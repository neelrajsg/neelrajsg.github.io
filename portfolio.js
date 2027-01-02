// Edit your portfolio here, or use the form in edit.html.
// An empty optional link ("") hides that button. Use public information only.
window.portfolio = {
  name: "Neelraj S G",
  shortName: "Neelraj",
  role: "Full-Stack Software Engineer",
  status: "Open to roles worldwide, including remote",
  location: "Bengaluru, India",
  intro: "I build healthcare software with Java, Spring Boot and React. I like tracking down the delay between a click and the data a clinician needs.",
  email: "neelrajsg@gmail.com",
  github: "https://github.com/neelrajsg",
  linkedin: "https://www.linkedin.com/in/neelrajsg/",
  resume: "", // Leave blank to use the built-in, printable résumé.
  resumePDF: "assets/Neelraj-S-G-Resume.pdf", // Optional PDF download inside the built-in résumé.
  about: [
    "My focus is healthtech, especially medical imaging and electronic health records (EHRs). As a software engineer at BMEC Imaging, I build the APIs and React interfaces hospital staff use to manage admissions, prescriptions and discharge.",
    "In DicomDesk, I process incoming scans in the background so clinicians can keep reviewing images while new studies load. I tackled a different performance problem at ISRO, where I cut API latency by 35% for a system processing 1,000+ satellite telemetry records a day.",
    "I’m also exploring generative AI. I’m learning how to use a team’s own documents to help large language models (LLMs) answer questions, and how AI agents can call APIs to complete multi-step tasks."
  ],
  contact: "I’m open to jobs and freelance projects worldwide, whether remote, hybrid or on-site.",

  skills: [
    { title: "Backend & data", items: ["Spring Boot", "Spring Security", "REST APIs", "Hibernate", "PostgreSQL", "MySQL", "SQLite", "Redis"] },
    { title: "Languages & UI", items: ["Java 21", "Python", "JavaScript", "SQL", "React", "JavaFX", "HTML", "CSS"] },
    { title: "Tools & delivery", items: ["Git", "Maven", "JUnit 5", "Postman", "Docker", "Linux", "AWS EC2 / S3", "Flyway"] }
  ],
  specialties: ["DICOM", "FHIR R4", "dcm4che", "Microservices", "Concurrency", "Test automation", "CI/CD", "Spring MVC", "Spring Data JPA", "JDBC", "Mockito"],

  // Each line of a role's details becomes a separate bullet on the résumé.
  experience: [
    {
      title: "Software Engineer",
      place: "BMEC Imaging Pvt. Ltd.",
      dates: "Mar 2026 – Present",
      details: "Build Spring Boot APIs and React interfaces for hospital admissions, prescriptions and discharge.\nDevelop DicomDesk, an offline DICOM viewer for CT and MRI scans.\nAdded role-based access to patient records and optimized PostgreSQL queries for patient lookups.\nAutomated MRI registration, segmentation and volume measurement in a single pipeline."
    },
    {
      title: "Software Engineer",
      place: "LG SoftIndia",
      dates: "Jun 2025 – Mar 2026",
      details: "Automated webOS updates and release checks with Python on Linux to reduce manual testing.\nDeveloped backend features for a European Copilot deployment."
    },
    {
      title: "Project Trainee",
      place: "Indian Space Research Organisation (ISRO)",
      dates: "Feb 2025 – May 2025",
      details: "Cut REST API latency by 35% for a system processing 1,000+ satellite telemetry records a day.\nHelped improve anomaly detection accuracy by 40% with real-time data processing and visualization."
    }
  ],

  education: [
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
      summary: "An offline viewer that lets clinicians review and measure CT and MRI scans while new studies load.",
      resumeSummary: "Used dcm4che and Java virtual threads to receive scans without blocking image review. Indexed studies locally in SQLite and built calibrated measurement tools.",
      details: "I used dcm4che to receive DICOM studies and SQLite to index them locally on Windows. Java 21 virtual threads handle incoming scans in the background, keeping the JavaFX controls responsive. I also built calibrated measurement tools and worked on integrity checks and DICOMDIR exports. Validation is ongoing.",
      tools: ["Java 21", "JavaFX", "DICOM", "SQLite"],
      image: "assets/dicomdesk.svg",
      demo: "", repo: ""
    },
    {
      title: "CareFlow",
      category: "Personal project · In development",
      summary: "I’m building a shared API so hospital, lab and pharmacy systems can exchange patient records.",
      resumeSummary: "Building a FHIR R4 API for hospitals, labs and pharmacies to exchange patient records. The service uses Spring Security for access control and Flyway to manage database changes.",
      details: "Each system can store patient information differently. CareFlow uses the FHIR R4 standard to give them a common format for exchanging records. I’m building REST APIs with Spring Boot and Spring Security, storing records in PostgreSQL with Spring Data JPA and managing schema changes with Flyway.",
      tools: ["Spring Boot", "FHIR R4", "PostgreSQL"],
      image: "assets/careflow.svg",
      demo: "", repo: "https://github.com/neelrajsg/CareFlow"
    },
    {
      title: "Satellite Telemetry",
      category: "ISRO · Project traineeship",
      summary: "Real-time telemetry analysis improved anomaly detection accuracy by 40%.",
      resumeSummary: "Helped build live charts so engineers could spot unusual satellite readings as they arrived. Supported three rounds of validation.",
      details: "Engineers needed to spot unusual readings as data arrived. I optimized REST APIs that processed 1,000+ satellite telemetry records a day, cutting latency by 35%. I also helped build real-time visualizations and supported three rounds of validation.",
      tools: ["REST APIs", "Data processing", "Visualization"],
      image: "assets/telemetry.svg",
      demo: "", repo: ""
    },
    {
      title: "CampusCore",
      category: "Academic project",
      summary: "One portal for 70+ students and faculty to check grades, track attendance and view timetables.",
      details: "Students can look up their own grades and schedules without asking an instructor. I built separate views for students and faculty so instructors can record attendance and update grades in the same system. The Java application uses Servlets, JSP and JDBC with MySQL.",
      tools: ["Java", "JSP", "Servlets", "MySQL"],
      image: "assets/campuscore.svg",
      demo: "", repo: "https://github.com/neelrajsg/StudentManagementSystem"
    },
    {
      title: "Smart Hospital Management System",
      category: "BMEC Imaging",
      summary: "Hospital staff can manage admissions, prescriptions and discharge in one patient record.",
      details: "I built React screens and Spring Boot APIs that let staff retrieve and update records according to their role. I tuned PostgreSQL queries for patient lookups and used JUnit 5 and Mockito to test the services and APIs.",
      tools: ["Spring Boot", "React", "PostgreSQL", "Redis"],
      image: "assets/hospital.svg",
      demo: "", repo: ""
    },
    {
      title: "MRI Stroke Analysis",
      category: "BMEC Imaging · Engineering project",
      summary: "A single pipeline takes MRI scans from raw images to segmented regions and volume measurements.",
      details: "I connected the processing steps so users don’t have to run each one separately. The pipeline converts DICOM scans to NIfTI, prepares and aligns the images to the MNI template, then uses nnU-Net to segment them. It calculates volumes from the resulting masks.",
      tools: ["DICOM", "NIfTI", "nnU-Net"],
      image: "assets/mri.svg",
      demo: "", repo: ""
    },
    {
      title: "Construction Dashboard",
      category: "Public project",
      summary: "Teams can compare sensor readings and track progress across construction sites in one view.",
      details: "I built browser-based charts that let teams compare readings side by side. Alerts flag unusual conditions so teams can see which sites need attention.",
      tools: ["JavaScript", "Data visualization"],
      image: "assets/construction.svg",
      demo: "", repo: "https://github.com/neelrajsg/Dashboard-for-real-time-monitoring-of-construction-projects"
    },
    {
      title: "IoT Plant Monitor",
      category: "Public project",
      summary: "A connected sensor lets growers check on plants remotely.",
      details: "I wrote C++ code to send sensor readings to a cloud service so users can check the latest measurements without visiting the device.",
      tools: ["C++", "IoT", "Cloud"],
      image: "assets/plant.svg",
      demo: "", repo: "https://github.com/neelrajsg/Iot-plant-monitering-system"
    },
    {
      title: "Airport Reservation System",
      category: "Public project",
      summary: "A Java app for booking flights and managing passenger reservations.",
      details: "I modeled the booking process in Java to connect passenger details with the corresponding flight reservation.",
      tools: ["Java"],
      image: "assets/airport.svg",
      demo: "", repo: "https://github.com/neelrajsg/AirportReservationSystem"
    },
    {
      title: "Pastapure ENT Hospital",
      category: "Website",
      summary: "The clinic’s new website reached 500+ visitors in its first quarter.",
      details: "I built the site so patients could find hospital information on a phone as easily as on a desktop. I adapted the navigation and layout for smaller screens with HTML, CSS and JavaScript and deployed the site on GitHub Pages.",
      tools: ["HTML", "CSS", "JavaScript"],
      image: "assets/clinic.svg",
      demo: "", repo: "https://github.com/neelrajsg/Pastapure-ENT-Hospital"
    },
    {
      title: "Sneakers Shopping Portal",
      category: "Practice project",
      summary: "An interactive storefront for browsing sneakers and viewing product details.",
      details: "I built the product layouts in HTML and CSS and used plain JavaScript to handle shoppers’ interactions with the catalog.",
      tools: ["HTML", "CSS", "JavaScript"],
      image: "assets/store.svg",
      demo: "", repo: "https://github.com/neelrajsg/Interactive-and-Dynamic-Sneakers-Shopping-Portal"
    },
    {
      title: "Media Player",
      category: "Public project",
      summary: "A Java player that lets users select several media files and play them together.",
      details: "I combined file selection and simultaneous playback in one app so users can start multiple files without opening a separate player for each one.",
      tools: ["Java"],
      image: "assets/player.svg",
      demo: "", repo: "https://github.com/neelrajsg/MediaPlayer"
    }
  ]
};
