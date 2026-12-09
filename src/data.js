import HeroImage from "/assets/hero-img.png";

const Image = {
  HeroImage,
};

export default Image;

import Tools1 from "/assets/tools/vscode.png";
import Tools2 from "/assets/tools/php.png";
import Tools3 from "/assets/tools/laravel.png";
import Tools4 from "/assets/tools/reactjs.png";
import Tools5 from "/assets/tools/tailwind.png";
import Tools6 from "/assets/tools/bootstrap.png";
import Tools7 from "/assets/tools/js.png";
import Tools8 from "/assets/tools/nextjs.png";
import Tools9 from "/assets/tools/nodejs.png";
import Tools10 from "/assets/tools/github.png";
import Tools11 from "/assets/tools/canva.png";
import Tools12 from "/assets/tools/figma.png";
import Tools15 from "/assets/tools/swift.png";
import Tools16 from "/assets/tools/swiftui.png";
import Tools17 from "/assets/tools/xcode.png";
import Tools18 from "/assets/tools/swift-testing.png";

export const listTools = [
  {
    id: 15,
    gambar: Tools15,
    nama: "Swift",
    ket: "iOS Programming Language",
    dad: "100",
  },
  {
    id: 16,
    gambar: Tools16,
    nama: "SwiftUI",
    ket: "iOS Application UI",
    dad: "200",
  },
  {
    id: 17,
    gambar: Tools17,
    nama: "Xcode",
    ket: "iOS Development & Debugging",
    dad: "300",
  },
  {
    id: 18,
    gambar: Tools18,
    nama: "Swift Testing",
    ket: "Application Testing",
    dad: "400",
  },
  {
    id: 12,
    gambar: Tools12,
    nama: "Figma",
    ket: "Interface Design & Prototyping",
    dad: "100",
  },
  {
    id: 10,
    gambar: Tools10,
    nama: "GitHub",
    ket: "Code Hosting & Collaboration",
    dad: "200",
  },
  {
    id: 1,
    gambar: Tools1,
    nama: "Visual Studio Code",
    ket: "Code Editor",
    dad: "300",
  },
  {
    id: 7,
    gambar: Tools7,
    nama: "JavaScript",
    ket: "Programming Language",
    dad: "400",
  },
  {
    id: 4,
    gambar: Tools4,
    nama: "React",
    ket: "UI Library",
    dad: "100",
  },
  {
    id: 8,
    gambar: Tools8,
    nama: "Next.js",
    ket: "React Framework",
    dad: "200",
  },
  {
    id: 9,
    gambar: Tools9,
    nama: "Node.js",
    ket: "JavaScript Runtime",
    dad: "300",
  },
  {
    id: 2,
    gambar: Tools2,
    nama: "PHP",
    ket: "Backend Programming Language",
    dad: "400",
  },
  {
    id: 3,
    gambar: Tools3,
    nama: "Laravel",
    ket: "PHP Web Framework",
    dad: "100",
  },
  {
    id: 14,
    gambar:
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
    nama: "MySQL",
    ket: "Relational Database",
    dad: "200",
  },
  {
    id: 13,
    gambar:
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg",
    nama: "Postman",
    ket: "API Testing",
    dad: "300",
  },
  {
    id: 5,
    gambar: Tools5,
    nama: "Tailwind CSS",
    ket: "CSS Framework",
    dad: "400",
  },
  {
    id: 6,
    gambar: Tools6,
    nama: "Bootstrap",
    ket: "CSS Framework",
    dad: "100",
  },
  {
    id: 11,
    gambar: Tools11,
    nama: "Canva",
    ket: "Visual Communication",
    dad: "200",
  },
];

import Proyek1 from "/assets/proyek/project1.jpg";
import Proyek2 from "/assets/proyek/project2.jpg";
import Proyek3 from "/assets/proyek/project3.jpg";
import Proyek4 from "/assets/proyek/project4.jpg";
import Proyek5 from "/assets/proyek/project5.jpg";
import Proyek6 from "/assets/proyek/project6.jpg";
import Proyek7 from "/assets/proyek/project7.jpg";
import Proyek8 from "/assets/proyek/kataku_project.jpg";
import Proyek9 from "/assets/proyek/strumme_project.jpg";

export const listProyek = [
  {
    id: 7,
    gambar: Proyek7,
    nama: "Beansight",
    demo: "https://apps.apple.com/id/app/beansight/id6829648292",
    desk: "An AI-powered iOS app that helps coffee sellers and buyers inspect green coffee beans together, making quality assessment more transparent.",
    desk2:
      "When buyers cannot inspect coffee in person, photos and quality claims can leave a gap in trust. Beansight brings sellers and buyers into a live video inspection with shared visual analysis. I conducted user interviews and observations, defined product requirements, and developed SwiftUI inspection guides, buyer-facing screens, call controls, and PDF report export. The app connects computer vision with a shared quality assessment experience to support more informed coffee trading and export discussions.",
    role: "Software Developer | iOS & Product Research",
    date: "2026",
    tools: ["Swift", "SwiftUI", "Vision", "Core ML", "LiveKit", "Swift Testing"],
    details: [
      "Research: Conducted user interviews and observations to understand the trust gap between coffee sellers and buyers, then translated findings into product requirements.",
      "Product development: Built inspection guides and buyer observation screens to make the shared assessment process easier to follow.",
      "Software development: Implemented and refined call controls, screen transitions, inspection results, and PDF report export in SwiftUI.",
      "Technology exploration: Used the app's Vision and Core ML results to present bean counts and defect summaries within the LiveKit inspection workflow.",
      "Iteration: Refined interface copy and interaction behaviour, and added automated checks for inspection flows.",
      "Outcome: Developed a working iOS inspection experience that gives both parties shared visual evidence for discussing quality. Analysis provides estimates for manual review, rather than formal grading or export certification.",
    ],
    features: [
      "Live video inspection between coffee sellers and buyers",
      "On-device green coffee bean detection and defect analysis",
      "Shared detection overlays, bean counts, and quality estimates",
      "Guidance for sample positioning, lighting, and inspection setup",
      "Inspection results and PDF quality-report export",
    ],
    dad: "200",
  },
  {
    id: 8,
    gambar: Proyek8,
    nama: "KATAKU",
    demo: "https://apps.apple.com/id/app/kataku/id6805430550",
    desk: "An iOS vocabulary-learning app that combines organised flashcards, spoken recall, and scheduled review to support repeated practice.",
    desk2:
      "Learning vocabulary involves organising new words, practising recall, and knowing when to revisit them. KATAKU brings these activities into an Indonesian-language learning app with FSRS-6 review scheduling, on-device spoken recall, and sentence correction. I conducted user interviews and observations, defined requirements, and built the onboarding flow, new-card summary, and reusable learning interface components. My work focused on helping learners understand the practice routine and move from creating words to reviewing them.",
    role: "Software Developer | iOS & Product Research",
    date: "2026",
    tools: ["Swift", "SwiftUI", "SwiftData", "Core ML", "WhisperKit"],
    details: [
      "Research: Conducted user interviews and observations, then formulated requirements for the learning experience.",
      "Product development: Translated the practice routine into onboarding that explains word collections, adding words, spoken practice, self-rating, and progress.",
      "Software development: Built the SwiftUI welcome and onboarding flow, first-use guidance, and a summary screen for newly created flashcards.",
      "Interface implementation: Developed reusable learning components and aligned typography, colours, and interaction states across card and progress screens.",
      "Project stack: The team-built app uses SwiftData for local learning records, WhisperKit for Indonesian spoken recall, and Core ML for sentence correction. My implementation focused on onboarding and the learning interface.",
      "Outcome: Delivered working onboarding and card-summary flows that connect user requirements with the app's learning routine. Spoken recall provides a temporary caption for self-review, rather than an automatic pronunciation score.",
    ],
    features: [
      "Vocabulary collections and flashcard creation",
      "FSRS-6 spaced repetition and self-rated review sessions",
      "On-device Indonesian spoken recall with temporary captions",
      "On-device sentence correction",
      "Learning progress and review activity",
      "Guided onboarding and new-card summaries",
    ],
    dad: "300",
  },
  {
    id: 9,
    gambar: Proyek9,
    nama: "StrumMe",
    desk: "An iOS app exploring how hand gestures can turn guitar chord and strumming practice into an interactive camera-based experience.",
    desk2:
      "StrumMe explores hand movements as controls for learning and experimenting with guitar sounds. I built the camera preview and hand-pose manager using Apple's Vision framework, then implemented strumming interactions and left-hand support. Working in SwiftUI, I also adapted the experience for landscape use and refined the landing screen and guidance. The app connects recognised gestures with chord and audio feedback, and was uploaded to TestFlight.",
    role: "Software Developer | iOS & Computer Vision",
    date: "2026",
    tools: ["Swift", "SwiftUI", "Vision", "AVFoundation"],
    details: [
      "Approach: Explored how Vision hand-pose detection could map real-world hand movements to chord selection and strumming interactions.",
      "Software development: Built the camera preview and hand-pose manager, then added strumming behaviour and left-hand support.",
      "Interaction design: Connected gesture recognition to the app's chord and audio interactions so users could experiment through movement.",
      "Iteration: Adapted camera and interface behaviour for landscape use, refined guidance components, and added light and dark landing-screen styles.",
      "Outcome: Developed an interactive iOS application and uploaded it to TestFlight, demonstrating a practical use of computer vision for gesture-controlled musical interaction.",
    ],
    features: [
      "Live camera preview and Vision hand-pose detection",
      "Gesture-based chord selection and strumming interactions",
      "Audio feedback through AVFoundation",
      "Left-hand support and landscape interaction",
      "Hand-position and interaction guides",
    ],
    dad: "400",
  },
  {
    id: 1,
    gambar: Proyek1,
    nama: "Website for Determining the Shortest Route for Disaster Medical Evacuation",
    desk: "Developed a web-based system to calculate the shortest evacuation routes using Dijkstra’s Algorithm",
    desk2:
      "Developed a web-based system to determine the shortest evacuation routes using Dijkstra’s Algorithm. Integrated Google Maps API for real-time spatial visualization. Implemented AHP (Analytic Hierarchy Process) to combine distance and time as route weights, enabling optimized decision-making during disaster medical evacuations.",
    role: "Full-Stack Developer",
    date: "2025",
    tools: [
      "PHP",
      "Laravel 12",
      "Tailwind",
      "Filament",
      "HTML",
      "CSS",
      "Javascript",
      "Google Maps API",
      "Dijkstra",
      "MySQL",
    ],
    details: [
      "Developed a web-based system to calculate the shortest evacuation routes using Dijkstra’s Algorithm.",
      "Integrated spatial data visualization with Google Maps API for real-time route visualization.",
      "Implemented decision-making weights with Analytic Hierarchy Process (AHP) for distance-time optimization.",
      "Designed interactive dashboards to assist medical evacuation in disaster-prone areas.",
      "Developed an interactive interface for users to input start and destination points dynamically.",
      "Built the system’s backend using PHP and Laravel Filament, ensuring efficient data processing and route computation.",
    ],
    features: [
      "Dashboard",
      "Waktu dan Cuaca / Time and Weather",
      "Page Manajemen Data (CRUD) Edge, Node, Titik Evakuasi, Puskesmas, Rumah Sakit, Persimpangan / Data Management Page (CRUD) Edge, Node, Evacuation Point, Health Center, Hospital, Intersection",
      "Hitung Bobot / Weight Calculation",
      "Update Edge / Edge Update",
      "Maps Hitung Rute Evakuasi / Evacuation Route Calculation Map",
    ],
    dad: "200",
  },
  {
    id: 2,
    gambar: Proyek2,
    nama: "Website Pijar",
    desk: "A website platform to support “Guru Muda” at Titik Pijar in reporting their activities, progress, documentation, achievements, assessments, and one-year plans.",
    desk2:
      "A website platform to support Guru Muda at Titik Pijar in reporting their activities, progress, documentation, achievements, assessments, and one-year plans. The platform enables administrators to manage annual reports, ensuring every aspect of teacher activities and accomplishments is well-documented and can be thoroughly evaluated. Integrated OpenStreetMap API for geospatial data visualization of remote program areas.",
    role: "Front-End Programmer",
    date: "2024",
    tools: [
      "PHP",
      "Laravel 11",
      "Bootstrap",
      "MySQL",
      "HTML",
      "CSS",
      "Javascript",
      "OpenStreetMap API",
    ],
    details: [
      "Built a responsive frontend interface from Figma designs using HTML, CSS, and Laravel Blade.",
      "Developed components to handle activity reports, documentation, and assessments submission.",
      "Integrated OpenStreetMap API for visualizing program areas and school locations in remote regions.",
      "Improved page load performance and ensured accessibility for low-bandwidth environments.",
    ],
    features: [
      "Dashboard",
      "Titik Pijar (menampilkan seluruh titik sekolah binaan pijar) / Pijar Points (displaying all Pijar partner school locations)",
      "Assessment (hasil observasi) / Assessment (observation results)",
      "Detail Titik Pijar (data SDM dan fasilitas sekolah) / Pijar Point Details (HR data and school facilities)",
      "Rencana Satu Tahun / One-Year Plan",
      "Kalender Pendidikan / Academic Calendar",
      "Data Siswa (menampilkan data siswa binaan beserta nilai calistung) / Student Data (displaying student records and literacy-numeracy scores)",
      "Form Cuti / Leave Form",
      "Rencana Satu Tahun / One-Year Plan",
      "Laporan Program (chart laporan kegiatan guru muda, hasil calistung, dan pencapaian program) / Program Report (charts of teacher activities, literacy-numeracy results, and program achievements)",
    ],
    dad: "300",
  },
  {
    id: 3,
    gambar: Proyek3,
    nama: "Website ArsaNote",
    desk: "A platform for working, collaborating, and managing multiple boards in an organized way to maximize team productivity and collaboration, while improving task organization and workflow efficiency in a work environment.",
    desk2:
      "A platform for working, collaborating, and managing multiple boards in an organized way to maximize team productivity and efficiency. Contributed to the development of features including user accounts, divisions, task notifications, and resource requests. Improved task board UI/UX and optimized team collaboration workflows.",
    role: "Front-End Programmer",
    date: "2024",
    tools: [
      "PHP",
      "CodeIgniter 3",
      "Bootstrap",
      "MySQL",
      "HTML",
      "CSS",
      "Javascript",
    ],
    details: [
      "Contributed to a Trello-like project management platform for internal organizational use.",
      "Developed new features including user accounts, divisions, notifications, and resource requests.",
      "Implemented a task assignment and progress tracking system for better workflow management.",
      "Improved UI/UX for task boards, optimizing layout and responsiveness for better usability.",
      "Collaborated with the backend team to fix critical bugs in real-time collaboration and data sync.",
    ],
    features: [
      "Workspace",
      "Board",
      "Card",
      "Division",
      "Kalender Kegiatan / Calender Activity",
      "Warehouse Request",
    ],
    detail: "/projects/arsanote",
    dad: "400",
  },
  {
    id: 4,
    gambar: Proyek4,
    nama: "Ideku - Furniture Company Profile Website",
    desk: "Developed a dynamic company profile website using Node.js and Express.js, designed RESTful APIs and implemented modular architecture for scalability, delivered a clean, responsive frontend integrated with backend services.",
    desk2:
      "Developed a dynamic company profile website using Node.js and Express.js, designed RESTful APIs, and implemented modular architecture for scalability. Delivered a clean, responsive frontend fully integrated with backend services.",
    role: "Back-End and Front-End Programmer",
    date: "2023",
    tools: [
      "NodeJS",
      "ExpressJS",
      "MySQL",
      "REST API",
      "HTML",
      "CSS",
      "Javascript",
    ],
    details: [
      "Built RESTful APIs to handle company profile data dynamically.",
      "Implemented modular backend architecture for scalability and maintainability.",
      "Designed and developed a responsive frontend interface with integrated API calls.",
      "Managed user input validation and routing using Express middleware.",
      "Managed routing logic, data flow, and API response formatting for efficient communication with the frontend.",
    ],
    features: ["Dashboard", "Login", "Page Manajemen Data (CRUD)"],
    github:
      "https://github.com/Kampus-Merdeka-Software-Engineering/BE-Semarang-1",
    github2:
      "https://github.com/Kampus-Merdeka-Software-Engineering/FE-Semarang-1",
    demo: "https://dinaseptyp.github.io/FE-Semarang-G-1.github.io/",
    detail: "/projects/ideku",
    dad: "500",
  },
  {
    id: 5,
    gambar: Proyek5,
    nama: "Sapi-Mou: Website Management and Administration of Dairy Cattle Farming",
    desk: "Website for Dairy Cattle Farming management. Responsible for system analysis, including designing and defining system requirements and database design.",
    desk2:
      "A website for dairy cattle farming management, responsible for system analysis, designing and defining system requirements and database architecture. Created Business Process Flows to guide development and ensure the system aligned with organizational goals. Oversaw implementation, supported issue resolution after deployment, and ensured data integrity through efficient and scalable database schema design.",
    role: "System Analyst (Product Owner)",
    date: "2023",
    tools: ["PHP", "Laravel", "MySQL", "HTML", "CSS", "Javascript"],
    details: [
      "Conducted system requirement analysis and documented technical specifications.",
      "Designed Business Process Flows to visualize and guide the development process.",
      "Created database design and schema to ensure data consistency and scalability.",
      "Ensured system alignment with organizational workflows and operational goals.",
      "Monitored system implementation and resolved issues during the initial deployment phase.",
    ],
    features: [
      "Dashboard",
      "Login & Register / Login & Register",
      "Data Akun Pemilik / Owner Account Data",
      "Pencatatan Data Susu / Milk Production Records",
      "Data Stok Tahu/Combor / Tofu/Combor Stock Data",
      "Pemesanan Stok / Stock Ordering",
      "Pembukuan Data Keuangan / Financial Record Keeping",
      "Penjadwalan Pemberian Pakan dan Memerah Susu / Feeding and Milking Schedule Management",
      "Mengirim Pesan ke Pengguna Lain / Send Messages to Other Users",
    ],
    detail: "/projects/sapimou",
    dad: "600",
  },
  {
    id: 6,
    gambar: Proyek6,
    nama: "Fashion Website: API CRUD Assignment",
    desk: "A web-based fashion platform featuring CRUD operations to manage products, users, and collections.  it includes secure login with JWT authentication and a simple interface.",
    desk2:
      "A web-based fashion platform featuring CRUD operations for managing products, users, and collections. Built using Python Flask with JWT authentication and a RESTful API. Integrated a simple frontend with HTML, CSS, and JavaScript, showcasing core principles of API development, authentication, and CRUD functionality.",
    role: "Full-Stack Developer",
    date: "2023",
    tools: [
      "Python",
      "JWT",
      "Flask",
      "PostgreSQL",
      "REST API",
      "AJAX",
      "HTML",
      "CSS",
      "Javascript",
    ],
    details: [
      "Developed a RESTful API using Python Flask to handle CRUD operations.",
      "Implemented JWT authentication for secure user login and session handling.",
      "Built a simple frontend with HTML, CSS, and JavaScript to interact with backend endpoints.",
      "Designed API endpoints for managing products, users, and fashion collections.",
      "Focused on demonstrating API integration, authentication, and CRUD logic in a cohesive project.",
    ],
    features: ["Dashboard", "Page Manajemen Data (CRUD)", "Login & Register"],
    detail: "/projects/fashion",
    dad: "700",
  },
];

export const timelineExperience = [
  {
    side: "left",
    title: "Apple Developer Academy @ UC, Jakarta",
    subtitle: "iOS Development & Product Research, Apprenticeship",
    date: "March 2026 - Dec 2026",
    skill: [
      "Product Research, User Interviews, Observation, Requirements Definition, Swift, SwiftUI, iOS Application Development, UI/UX Design, Problem Solving, Team Collaboration",
    ],
    dad: "100",
  },
  {
    side: "right",
    title: "Universitas Jember",
    subtitle: "Bachelor's Degree in Information Technology",
    date: "Aug 2021 - Jul 2025",
    skill: [
      "Software Analysis and Design, Algorithms and Programming, Object-Oriented Programming, Database Systems, Mobile Application Development, Human-Computer Interaction, UI/UX Design, Web Programming, Internship",
    ],
    dad: "100",
  },
  {
    side: "left",
    title: "Frontend Developer at CTARSA Foundation, detikcom",
    subtitle: "Certified Internship (MSIB) by Ministry of Education",
    date: "Feb 2024 - Jun 2024",
    skill: [
      "Feature Development, Frontend Development, UI/UX Design, Problem Solving, Project Management, Teamwork, Communication, Critical Thinking, Time Management",
    ],
    dad: "200",
  },
  {
    side: "right",
    title: "RevoU x Kampus Merdeka, August 2023 Cohort",
    subtitle: "Independent Study (SIB) by Ministry of Education",
    date: "Aug 2023 - Dec 2023",
    skill: [
      "Full-Stack Web Development, Frontend Development, Backend Development, Databases, Deployment, Project Management, Team Collaboration, Data Analytics",
    ],
    dad: "300",
  },
  {
    side: "left",
    title: "Laboratory Teaching Assistant",
    subtitle: "Database Laboratory of Computer Science, University of Jember",
    date: "Aug 2022 - Aug 2023",
    skill: [
      "Database Systems, SQL, MySQL, PostgreSQL, Problem Solving, Communication, Teamwork, Critical Thinking, Time Management",
    ],
    dad: "400",
  },
];
