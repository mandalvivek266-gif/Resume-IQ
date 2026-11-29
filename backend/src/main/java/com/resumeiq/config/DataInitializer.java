package com.resumeiq.config;

import com.resumeiq.entity.Skill;
import com.resumeiq.entity.User;
import com.resumeiq.repository.SkillRepository;
import com.resumeiq.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final SkillRepository skillRepository;
    private final PasswordEncoder passwordEncoder;

    public DataInitializer(UserRepository userRepository, SkillRepository skillRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.skillRepository = skillRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        // Seed default demo candidate
        if (!userRepository.existsByEmail("candidate@resumeiq.com")) {
            User candidate = new User("Alex Mercer", "candidate@resumeiq.com", passwordEncoder.encode("password123"), "ROLE_USER");
            userRepository.save(candidate);
        }

        if (!userRepository.existsByEmail("alex.johnson@example.com")) {
            User demoUser = new User("Alex Johnson", "alex.johnson@example.com", passwordEncoder.encode("password123"), "ROLE_USER");
            userRepository.save(demoUser);
        }

        // Seed default admin
        if (!userRepository.existsByEmail("admin@resumeiq.com")) {
            User admin = new User("System Administrator", "admin@resumeiq.com", passwordEncoder.encode("password123"), "ROLE_ADMIN");
            userRepository.save(admin);
        }

        if (!userRepository.existsByEmail("admin@resumeiq.ai")) {
            User adminUser = new User("Admin Officer", "admin@resumeiq.ai", passwordEncoder.encode("admin123"), "ROLE_ADMIN");
            userRepository.save(adminUser);
        }

        // Seed core skill dictionary
        if (skillRepository.count() == 0) {
            List<Skill> skills = List.of(
                    new Skill("Java", "Programming Languages"),
                    new Skill("JavaScript", "Programming Languages"),
                    new Skill("TypeScript", "Programming Languages"),
                    new Skill("Python", "Programming Languages"),
                    new Skill("SQL", "Programming Languages"),
                    new Skill("C++", "Programming Languages"),
                    new Skill("Spring Boot", "Frameworks & Libraries"),
                    new Skill("Spring Data JPA", "Frameworks & Libraries"),
                    new Skill("Spring Security", "Frameworks & Libraries"),
                    new Skill("React.js", "Frameworks & Libraries"),
                    new Skill("Tailwind CSS", "Frameworks & Libraries"),
                    new Skill("Hibernate", "Frameworks & Libraries"),
                    new Skill("MySQL", "Databases & Storage"),
                    new Skill("PostgreSQL", "Databases & Storage"),
                    new Skill("MongoDB", "Databases & Storage"),
                    new Skill("Redis", "Databases & Storage"),
                    new Skill("Docker", "Cloud & Infrastructure"),
                    new Skill("Kubernetes", "Cloud & Infrastructure"),
                    new Skill("AWS", "Cloud & Infrastructure"),
                    new Skill("Git", "Tools & DevOps"),
                    new Skill("Maven", "Tools & DevOps"),
                    new Skill("Postman", "Tools & DevOps"),
                    new Skill("Linux", "Tools & DevOps"),
                    new Skill("REST APIs", "Architecture & Methods"),
                    new Skill("Microservices", "Architecture & Methods"),
                    new Skill("Agile / Scrum", "Soft Skills & Methodologies"),
                    new Skill("Problem Solving", "Soft Skills & Methodologies")
            );
            skillRepository.saveAll(skills);
        }
    }
}
