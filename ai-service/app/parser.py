import os
import re
import io
import base64
from typing import Dict, Any, List, Optional

try:
    import fitz  # PyMuPDF
except ImportError:
    fitz = None

try:
    import docx
except ImportError:
    docx = None

def extract_text_from_pdf_bytes(pdf_bytes: bytes) -> str:
    """Extract clean text from PDF binary stream using PyMuPDF (fitz) or fallback."""
    if fitz:
        try:
            doc = fitz.open(stream=pdf_bytes, filetype="pdf")
            text_blocks = []
            for page in doc:
                text_blocks.append(page.get_text())
            doc.close()
            return "\n".join(text_blocks)
        except Exception as e:
            # Fallback text regex extractor for raw PDF streams if fitz throws an internal error
            raw = pdf_bytes.decode('latin-1', errors='ignore')
            strings = re.findall(r'\((.*?)\)T[jJ]', raw)
            if strings:
                return " ".join(strings)
            return ""
    else:
        # Simple string extraction if fitz is not installed
        raw = pdf_bytes.decode('latin-1', errors='ignore')
        strings = re.findall(r'\((.*?)\)T[jJ]', raw)
        return " ".join(strings) if strings else raw[:2000]

def extract_text_from_docx_bytes(docx_bytes: bytes) -> str:
    """Extract text from DOCX binary stream."""
    if docx:
        try:
            file_stream = io.BytesIO(docx_bytes)
            doc = docx.Document(file_stream)
            paragraphs = [p.text for p in doc.paragraphs if p.text.strip()]
            for table in doc.tables:
                for row in table.rows:
                    for cell in row.cells:
                        if cell.text.strip():
                            paragraphs.append(cell.text.strip())
            return "\n".join(paragraphs)
        except Exception:
            return ""
    else:
        return docx_bytes.decode('latin-1', errors='ignore')[:3000]

SECTION_HEADERS = {
    "summary": [r"summary", r"professional summary", r"career objective", r"profile", r"about me"],
    "experience": [r"experience", r"work experience", r"employment history", r"professional experience", r"internships?"],
    "education": [r"education", r"academic background", r"academic qualifications?", r"qualifications?"],
    "skills": [r"skills", r"technical skills", r"competencies", r"core competencies", r"technologies"],
    "projects": [r"projects", r"academic projects", r"key projects", r"technical projects"],
    "certifications": [r"certifications?", r"licenses?", r"courses?", r"awards?", r"achievements?"]
}

def segment_sections(text: str) -> Dict[str, str]:
    """Segment resume text into standard structural sections."""
    sections: Dict[str, str] = {
        "summary": "",
        "experience": "",
        "education": "",
        "skills": "",
        "projects": "",
        "certifications": "",
        "other": ""
    }

    lines = text.split("\n")
    current_section = "summary"
    buffer: List[str] = []

    for line in lines:
        cleaned_line = line.strip().lower()
        if len(cleaned_line) < 40:
            matched_header = None
            for sec_name, patterns in SECTION_HEADERS.items():
                for pat in patterns:
                    if re.fullmatch(rf"(?:[0-9]+\.\s*)?{pat}(?:\s*[:\-])?", cleaned_line):
                        matched_header = sec_name
                        break
                if matched_header:
                    break

            if matched_header:
                if buffer:
                    sections[current_section] = (sections[current_section] + "\n" + "\n".join(buffer)).strip()
                    buffer = []
                current_section = matched_header
                continue

        buffer.append(line)

    if buffer:
        sections[current_section] = (sections[current_section] + "\n" + "\n".join(buffer)).strip()

    return sections

def audit_resume_structure(text: str, sections: Dict[str, str]) -> Dict[str, Any]:
    """Evaluate resume completeness, structure, and formatting metrics."""
    word_count = len(re.findall(r'\b\w+\b', text))
    char_count = len(text)
    
    # Section presence checklist
    present_sections = [sec for sec, content in sections.items() if len(content.strip()) > 30 and sec != "other"]
    missing_sections = [sec for sec in ["education", "skills", "projects", "experience"] if sec not in present_sections]
    
    # Structure score: 100 max based on completeness and word count
    structure_score = 40.0
    if "skills" in present_sections:
        structure_score += 20.0
    if "education" in present_sections:
        structure_score += 15.0
    if "experience" in present_sections or "projects" in present_sections:
        structure_score += 15.0
    if "summary" in present_sections:
        structure_score += 10.0

    # Penalize if too short or excessively long
    if word_count < 150:
        structure_score = max(20.0, structure_score - 25.0)
    elif word_count > 1500:
        structure_score = max(50.0, structure_score - 10.0)

    # Detect contact info
    email_match = re.search(r'[\w\.-]+@[\w\.-]+\.\w+', text)
    phone_match = re.search(r'(?:\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}', text)
    linkedin_match = re.search(r'linkedin\.com/in/[\w\-]+', text, re.IGNORECASE)
    github_match = re.search(r'github\.com/[\w\-]+', text, re.IGNORECASE)

    return {
        "word_count": word_count,
        "char_count": char_count,
        "structure_score": round(min(100.0, structure_score), 1),
        "present_sections": present_sections,
        "missing_sections": missing_sections,
        "has_contact_info": bool(email_match or phone_match),
        "email": email_match.group(0) if email_match else None,
        "phone": phone_match.group(0) if phone_match else None,
        "linkedin": linkedin_match.group(0) if linkedin_match else None,
        "github": github_match.group(0) if github_match else None
    }

def parse_resume(filename: str, content_base64: Optional[str] = None, raw_text: Optional[str] = None) -> Dict[str, Any]:
    """Parse resume document from base64 or raw text and return structured analysis."""
    text = ""
    if raw_text:
        text = raw_text
    elif content_base64:
        binary_data = base64.b64decode(content_base64)
        ext = os.path.splitext(filename)[1].lower()
        if ext == ".pdf":
            text = extract_text_from_pdf_bytes(binary_data)
        elif ext in [".docx", ".doc"]:
            text = extract_text_from_docx_bytes(binary_data)
        else:
            text = binary_data.decode("utf-8", errors="ignore")

    # Clean whitespace
    cleaned_text = re.sub(r'[ \t]+', ' ', text)
    cleaned_text = re.sub(r'\n{3,}', '\n\n', cleaned_text).strip()

    sections = segment_sections(cleaned_text)
    audit = audit_resume_structure(cleaned_text, sections)

    return {
        "filename": filename,
        "extracted_text": cleaned_text,
        "sections": sections,
        "audit": audit
    }
