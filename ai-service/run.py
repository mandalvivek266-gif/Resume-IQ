import uvicorn
import os

if __name__ == "__main__":
    port = int(os.environ.get("AI_SERVICE_PORT", 8000))
    host = os.environ.get("AI_SERVICE_HOST", "0.0.0.0")
    print(f"Starting ResumeIQ AI Microservice on {host}:{port}...")
    uvicorn.run("app.main:app", host=host, port=port, reload=False)
