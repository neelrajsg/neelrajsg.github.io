// Edit your portfolio here, or use the form in edit.html.
// An empty optional link ("") hides that button. Use public information only.
window.portfolio = {
  name: "Neelraj S G",
  shortName: "Neelraj",
  role: "Software Engineer",
  status: "Open to opportunities",
  location: "Bengaluru, India",
  intro: "I build Java APIs and React interfaces for hospitals at BMEC Imaging. I also develop DicomDesk, an offline viewer for CT and MRI scans.",
  email: "neelrajsg@gmail.com",
  github: "https://github.com/neelrajsg",
  linkedin: "https://www.linkedin.com/in/neelrajsg/",
  resume: "", // Leave blank to use the built-in, printable résumé.
  resumePDF: "assets/Neelraj-S-G-Resume.pdf", // Optional PDF download inside the built-in résumé.
  about: [
    "I’m a software engineer in Bengaluru. My first role at ISRO involved a stream of satellite telemetry. At LG SoftIndia, I wrote Python tools to check webOS releases. Today, I work on hospital records and medical imaging at BMEC Imaging.",
    "One problem I enjoy solving is how to keep an application responsive while it handles a lot of data. In DicomDesk, I use Java 21 virtual threads to process incoming studies while the user browses scans.",
    "I’m interested in Java backend and full-stack roles, especially on teams building healthcare products."
  ],
  contact: "Hiring for a software engineering role or curious about one of my projects? I’d be happy to talk.",

  skills: [
    { title: "Languages & UI", items: ["Java 21", "Python", "JavaScript", "SQL", "React", "JavaFX", "HTML", "CSS"] },
    { title: "Backend & data", items: ["Spring Boot", "Spring Security", "REST APIs", "Hibernate", "PostgreSQL", "MySQL", "SQLite", "Redis"] },
    { title: "Tools & delivery", items: ["Git", "Maven", "JUnit 5", "Postman", "Docker", "Linux", "AWS EC2 / S3", "Flyway"] }
  ],
  specialties: ["DICOM", "dcm4che", "FHIR R4", "Spring MVC", "Spring Data JPA", "JDBC", "Mockito", "CI/CD", "Microservices", "Concurrency"],

  experience: [
    {
      title: "Software Engineer",
      place: "BMEC Imaging Pvt. Ltd.",
      dates: "Mar 2026 – Present",
      details: "Built Spring Boot APIs and React screens for admissions, prescriptions and discharge. Implemented role-based access, tuned PostgreSQL queries and wrote JUnit 5 and Mockito tests. Developed an MRI pipeline for registration, segmentation and volume measurement."
    },
    {
      title: "Software Engineer",
      place: "LG SoftIndia",
      dates: "Jun 2025 – Mar 2026",
      details: "Automated webOS integration checks, updates and release validation with Python on Linux. Developed backend features for a European Copilot deployment."
    },
    {
      title: "Project Trainee",
      place: "Indian Space Research Organisation (ISRO)",
      dates: "Feb 2025 – May 2025",
      details: "Built APIs for 1,000+ telemetry records per day and reduced latency by 35%. Real-time processing and visualization improved anomaly detection accuracy by 40%."
    },
    {
      title: "B.Tech in Computer Engineering",
      place: "Presidency University, Bengaluru",
      dates: "2025"
    },
    {
      title: "Java Spring Framework, Spring Boot, Spring AI – Gen AI",
      place: "Telusko on Udemy",
      dates: "Dec 2024"
    }
  ],

  // The first three entries appear on the homepage and printable résumé.
  // Original drawings illustrate these projects. Replace them with your own screenshots as needed.
  projects: [
    {
      title: "DicomDesk Enterprise",
      category: "BMEC Imaging · In development",
      summary: "An offline Windows workstation for receiving, viewing and exporting medical scans.",
      details: "I built study navigation, calibrated measurement tools and DICOM networking with dcm4che. The workstation indexes incoming studies in SQLite and uses virtual threads to keep the JavaFX viewer responsive. I also worked on integrity checks and DICOMDIR exports. Development and validation are ongoing.",
      tools: ["Java 21", "JavaFX", "DICOM", "SQLite"],
      image: "assets/dicomdesk.svg",
      demo: "", repo: ""
    },
    {
      title: "CareFlow",
      category: "Personal project · In development",
      summary: "A clinical integration platform for sharing patient records across hospital systems.",
      details: "I’m building a FHIR R4 integration layer for hospital, laboratory and pharmacy systems. Spring Boot handles the REST endpoints, Spring Security controls access, and Spring Data JPA maps records to PostgreSQL. I use Flyway to keep schema changes repeatable.",
      tools: ["Spring Boot", "FHIR R4", "PostgreSQL"],
      image: "assets/careflow.svg",
      demo: "", repo: "https://github.com/neelrajsg/CareFlow"
    },
    {
      title: "CampusCore",
      category: "Academic project",
      summary: "A Java portal for 70+ students and faculty to manage attendance, grades and schedules.",
      details: "I built the portal using Java MVC. Students can review their academic records and timetables, while faculty can update grades and attendance. Servlets handle requests, JSP renders each page, and JDBC connects the application to MySQL.",
      tools: ["Java", "JSP", "Servlets", "MySQL"],
      image: "assets/campuscore.svg",
      demo: "", repo: "https://github.com/neelrajsg/StudentManagementSystem"
    },
    {
      title: "Satellite Telemetry",
      category: "ISRO · Project traineeship",
      summary: "REST APIs for more than 1,000 satellite telemetry records a day, with 35% lower latency.",
      details: "At ISRO, I optimized the backend that processed incoming satellite data. Real-time processing and visualization improved anomaly detection accuracy by 40%. I also supported three rounds of validation.",
      tools: ["REST APIs", "Data processing", "Visualization"],
      image: "assets/telemetry.svg",
      demo: "", repo: ""
    },
    {
      title: "Smart Hospital Management System",
      category: "BMEC Imaging",
      summary: "Clinical software for managing patient records, admissions, prescriptions and discharge.",
      details: "I built React screens and Spring Boot services for hospital staff. I mapped electronic health records to PostgreSQL, implemented role-based access, tuned queries and tested the service and API layers with JUnit 5 and Mockito.",
      tools: ["Spring Boot", "React", "PostgreSQL", "Redis"],
      image: "assets/hospital.svg",
      demo: "", repo: ""
    },
    {
      title: "MRI Stroke Analysis",
      category: "BMEC Imaging · Engineering project",
      summary: "An image-processing pipeline that converts MRI studies into segmentations and volume measurements.",
      details: "I integrated DICOM-to-NIfTI conversion, preprocessing and registration to the MNI template. The pipeline uses nnU-Net to segment images and calculates volumes from the resulting masks.",
      tools: ["DICOM", "NIfTI", "nnU-Net"],
      image: "assets/mri.svg",
      demo: "", repo: ""
    },
    {
      title: "Construction Dashboard",
      category: "Public project",
      summary: "A monitoring dashboard for viewing sensor readings and tracking construction progress.",
      details: "The dashboard brings project metrics into a browser view. Charts help teams compare readings across sites and alerts draw attention to unusual conditions.",
      tools: ["JavaScript", "Data visualization"],
      image: "assets/construction.svg",
      demo: "", repo: "https://github.com/neelrajsg/Dashboard-for-real-time-monitoring-of-construction-projects"
    },
    {
      title: "IoT Plant Monitor",
      category: "Public project",
      summary: "A compact sensor project that connects plant monitoring hardware to the cloud.",
      details: "I used C++ and a small set of components to connect plant sensors to a cloud service. The project explores how a simple device can make its readings available remotely.",
      tools: ["C++", "IoT", "Cloud"],
      image: "assets/plant.svg",
      demo: "", repo: "https://github.com/neelrajsg/Iot-plant-monitering-system"
    },
    {
      title: "Airport Reservation System",
      category: "Public project",
      summary: "A Java application for booking flights and handling passenger reservations.",
      details: "I built this project to practice modeling flight reservations in Java. The repository contains the application code for the booking workflow.",
      tools: ["Java"],
      image: "assets/airport.svg",
      demo: "", repo: "https://github.com/neelrajsg/AirportReservationSystem"
    },
    {
      title: "Pastapure ENT Hospital",
      category: "Website",
      summary: "A responsive clinic website that attracted over 500 visitors in its first quarter.",
      details: "I built the hospital website using HTML, CSS and JavaScript. I adapted the navigation and page layout for phones and desktop browsers and used GitHub Pages for hosting.",
      tools: ["HTML", "CSS", "JavaScript"],
      image: "assets/clinic.svg",
      demo: "", repo: "https://github.com/neelrajsg/Pastapure-ENT-Hospital"
    },
    {
      title: "Sneakers Shopping Portal",
      category: "Practice project",
      summary: "An interactive sneaker storefront built with plain HTML, CSS and JavaScript.",
      details: "I used this storefront to practice product layouts and browser interactions. The repository includes the source code and previews of the shopping interface.",
      tools: ["HTML", "CSS", "JavaScript"],
      image: "assets/store.svg",
      demo: "", repo: "https://github.com/neelrajsg/Interactive-and-Dynamic-Sneakers-Shopping-Portal"
    },
    {
      title: "Media Player",
      category: "Public project",
      summary: "A Java application that can play multiple selected media files at the same time.",
      details: "I built the file selection and playback workflow so a user can load several media files and play them together.",
      tools: ["Java"],
      image: "assets/player.svg",
      demo: "", repo: "https://github.com/neelrajsg/MediaPlayer"
    }
  ]
};
