
// ==========================================
// NOUR'S WORLD - PORTFOLIO DATA
// ==========================================

import { SpriteName } from '../pixel/sprites';


// ==========================================
// INTERFACES
// ==========================================

export interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  highlights: string[];
  tech: string[];
  icon: SpriteName;
  tint?: string;
}

export interface Project {
  title: string;
  type: string;
  year: string;
  summary: string;
  highlights: string[];
  tech: string[];
  awards?: string[];
  status?: 'In progress';
  featured?: boolean;
  icon: SpriteName;
  tint?: string;
  image?: string;
  repoUrl?: string;
  liveUrl?: string;
}

export interface Award {
  place: string;
  event: string;
  year: string;
  project: string;
  tier: 'challenge' | 'advancement';
}

export interface Skill {
  name: string;
  color: string;
}

export interface SkillGroup {
  name: string;
  icon: SpriteName;
  items: Skill[];
}


// ==========================================
// 1. PERSONAL PROFILE
// ==========================================

export const profile = {
  name: 'Nour El Houda Zahrouni',
  handle: 'Nour',
  role: 'Business Computing Student',

  tagline:
    'Business Information Systems · Development · Data & AI',

  location: 'Tunis, Tunisia',

  email: 'nourzahrounil6@gmail.com',

  github:
    'https://github.com/nourelhoudazahrouni',

  linkedin:
    'https://www.linkedin.com/in/nour-el-houda-zahrouni-74ba85335/',

  availability:
    'Open to PFE internships & opportunities',

  about: [

    'I am a final-year Business Computing student at ESPRIT School of Business, specializing in Business Information Systems.',

    'I am passionate about software development, artificial intelligence, business intelligence and digital transformation. I enjoy building applications that combine technology, data and business needs.',

    'Through academic projects and professional experience, I have developed practical skills in web development, mobile applications, data engineering, ERP systems and AI-powered solutions.',

    'I am a curious, motivated and creative person who enjoys teamwork, solving problems and discovering new technologies.',

    'My goal is to contribute to innovative digital solutions while continuously improving my technical and professional skills.'

  ],
};


// ==========================================
// 2. MINECRAFT SPLASHES
// ==========================================

export const splashes = [

  'Adventure awaits!',
  'Welcome to my world!',
  'Made in Tunisia!',
  'Class of 2027!',
  'Powered by Java!',
  'Data meets creativity!',
  'Business meets technology!',
  'Now with Artificial Intelligence!',
  'Built with passion!',
  'Always learning!',
  'Open to opportunities!',
  'Powered by Spring Boot!',
  'Explore my projects!',
  'Hold click to mine!',
  'Press F3!',
  'Every block tells a story!',
  'Discover my skills!',
  'Level up your knowledge!',
  'From data to decisions!',
  'Keep exploring!'

];


// ==========================================
// 3. PLAYER STATISTICS
// ==========================================

export const stats: {
  label: string;
  value: string;
  icon: SpriteName;
}[] = [

  {
    label: 'Internships completed',
    value: '1',
    icon: 'pickaxe'
  },

  {
    label: 'Academic projects',
    value: '10+',
    icon: 'chest'
  },

  {
    label: 'Certifications',
    value: '7',
    icon: 'trophy'
  },

  {
    label: 'Languages',
    value: '4',
    icon: 'book'
  },

];


// ==========================================
// 4. EDUCATION
// ==========================================

export const education = {

  degree:
    'Bachelor’s Degree in Business Computing',

  school:
    'ESPRIT School of Business',

  period: '2024 – 2027',

  start: '2024-09-01',

  end: '2027-06-30',

  coursework: [

    'Business Information Systems',
    'Software Development',
    'Web Development',
    'Mobile Application Development',
    'Artificial Intelligence',
    'Business Intelligence',
    'Data Warehouse',
    'Database Systems',
    'ERP & CRM',
    'Business Process Management',
    'Object-Oriented Programming',
    'UML Design',
    'Computer Networks',
    'Project Management',
    'Software Quality & Testing',
    'Electronic Business'

  ],

};


// ==========================================
// 5. LANGUAGES
// ==========================================

export const languages = [

  {
    name: 'Arabic',
    level: 'Native'
  },

  {
    name: 'French',
    level: 'Professional proficiency'
  },

  {
    name: 'English',
    level: 'Professional proficiency'
  },

  {
    name: 'German',
    level: 'Intermediate (B1.1)'
  },

];


// ==========================================
// 6. PROFESSIONAL EXPERIENCE
// ==========================================

export const experience: Experience[] = [

  {
    company: 'Tunisian Saudi Bank (TSB)',

    role: 'Information Systems Intern',

    period: 'Jun 2026 – Aug 2026',

    location: 'Tunis, Tunisia',

    highlights: [

      'Discovered the role of information systems in the banking sector.',

      'Participated in activities related to internal banking operations and document processing.',

      'Developed a better understanding of professional workflows and organizational processes.',

      'Observed how digital systems support operational efficiency and information management.',

      'Improved communication, teamwork and professional organization skills.'

    ],

    tech: [

      'Information Systems',
      'Banking Operations',
      'Document Management',
      'Business Processes'

    ],

    icon: 'pickaxe',

    tint: '#4ee6e6',

  },

];


// ==========================================
// 7. PROJECTS
// ==========================================

export const projects: Project[] = [

  // PROJECT 01

  {
    title: 'LifeSwap AI',

    type: 'Mobile Development & AI',

    year: '2026',

    summary:
      'A mobile platform designed to help users exchange skills, share knowledge and connect through collaborative learning.',

    highlights: [

      'Developed an Android application using Java and XML.',

      'Implemented user registration and authentication with Firebase Authentication.',

      'Managed user profiles and skills using Cloud Firestore.',

      'Implemented skill creation, modification and deletion.',

      'Designed skill exchange and request management features.',

      'Collaborated within a team using GitHub and the Scrum methodology.'

    ],

    tech: [

      'Java',
      'XML',
      'Android Studio',
      'Firebase Authentication',
      'Cloud Firestore',
      'GitHub',
      'Scrum',
      'UML'

    ],

    featured: true,

    icon: 'star',

    tint: '#55c94a',

  },


  // PROJECT 02

  {
    title: 'AI-CareerMatch',

    type: 'Full Stack & Artificial Intelligence',

    year: '2026',

    summary:
      'An intelligent career recommendation platform designed to connect students with internship and career opportunities based on their profiles.',

    highlights: [

      'Developed a backend using Spring Boot.',

      'Integrated a Python AI service using FastAPI.',

      'Implemented REST API communication between the backend and the AI service.',

      'Tested career recommendation functionalities.',

      'Organized the project into separate backend and AI service modules.',

      'Designed student and administrator functionalities.'

    ],

    tech: [

      'Java',
      'Spring Boot',
      'Python',
      'FastAPI',
      'REST APIs',
      'MySQL',
      'Postman',
      'GitHub'

    ],

    featured: true,

    icon: 'orb',

    tint: '#a78bfa',

  },


  // PROJECT 03

  {
    title: 'Retail Sales Analytics',

    type: 'Data Warehouse & Business Intelligence',

    year: '2026',

    summary:
      'An end-to-end business intelligence solution that transforms retail sales data into actionable insights through data integration and interactive dashboards.',

    highlights: [

      'Designed a dimensional data warehouse using a star schema.',

      'Created fact and dimension tables in PostgreSQL.',

      'Developed ETL jobs using Talend Open Studio.',

      'Applied data cleaning, transformation and integration processes.',

      'Validated data quality using SQL queries.',

      'Created interactive Power BI dashboards and DAX measures.',

      'Analyzed sales performance, profitability and geographical trends.'

    ],

    tech: [

      'Talend',
      'PostgreSQL',
      'pgAdmin 4',
      'Power BI',
      'DAX',
      'SQL',
      'ETL',
      'Data Warehouse'

    ],

    featured: true,

    icon: 'chest',

    tint: '#f2c811',

  },


  // PROJECT 04

  {
    title: 'SpaceMission',

    type: 'Full Stack Web Development',

    year: '2026',

    summary:
      'A web application designed to manage space missions, agencies, astronauts and related information.',

    highlights: [

      'Developed backend functionalities using Spring Boot.',

      'Implemented CRUD operations and REST APIs.',

      'Designed relationships between application entities.',

      'Integrated a MySQL database.',

      'Tested API endpoints using Postman.',

      'Collaborated with team members using Git and GitHub.'

    ],

    tech: [

      'Java',
      'Spring Boot',
      'Angular',
      'MySQL',
      'REST APIs',
      'Postman',
      'GitHub'

    ],

    featured: true,

    icon: 'orb',

    tint: '#627bff',

  },


  // PROJECT 05

  {
    title: 'EcoMind AI',

    type: 'Artificial Intelligence & Sustainability',

    year: '2026',

    summary:
      'An AI-powered ecological coaching project designed to encourage environmentally responsible habits and sustainable lifestyles.',

    highlights: [

      'Explored the use of artificial intelligence for environmental awareness.',

      'Designed a concept focused on personalized ecological recommendations.',

      'Combined digital innovation with sustainable development objectives.'

    ],

    tech: [

      'Artificial Intelligence',
      'Sustainability',
      'Digital Innovation'

    ],

    icon: 'sapling',

    tint: '#6db33f',

  },


  // PROJECT 06

  {
    title: 'FORSATN',

    type: 'Digital Platform & Social Innovation',

    year: '2026',

    summary:
      'A digital platform concept designed to help young Tunisians discover professional and personal development opportunities.',

    highlights: [

      'Designed a platform focused on opportunities for young people.',

      'Explored user needs and digital accessibility.',

      'Developed a solution concept supporting youth empowerment.'

    ],

    tech: [

      'Digital Platforms',
      'Business Analysis',
      'Social Innovation',
      'UI/UX Design'

    ],

    icon: 'book',

    tint: '#ff7043',

  },


  // PROJECT 07

  {
    title: 'Spotify Analytics',

    type: 'Data Analytics & Visualization',

    year: '2026',

    summary:
      'A music analytics project focused on exploring Spotify data and presenting meaningful insights through interactive visualizations.',

    highlights: [

      'Worked with music-related datasets.',

      'Used Python for data search and analysis.',

      'Created interactive dashboards using Power BI.',

      'Explored advanced data visualizations using Deneb.'

    ],

    tech: [

      'Python',
      'Power BI',
      'Deneb',
      'Data Analytics',
      'Data Visualization'

    ],

    icon: 'star',

    tint: '#1db954',

  },


  // PROJECT 08

  {
    title: 'Sahel Smart Waste',

    type: 'Business Intelligence & Sustainability',

    year: '2026',

    summary:
      'A data-driven project focused on improving waste management and supporting sustainable decision-making.',

    highlights: [

      'Explored waste management challenges.',

      'Designed indicators to support environmental monitoring.',

      'Used data visualization to communicate key insights.',

      'Connected business intelligence with sustainable development.'

    ],

    tech: [

      'Business Intelligence',
      'Power BI',
      'Data Visualization',
      'Sustainability'

    ],

    icon: 'sapling',

    tint: '#43a047',

  },


  // PROJECT 09

  {
    title: 'SAP Business AI',

    type: 'ERP & Artificial Intelligence',

    year: '2026',

    summary:
      'An academic project exploring the integration of artificial intelligence into enterprise resource planning systems and business processes.',

    highlights: [

      'Explored SAP Business AI and the ERP flywheel.',

      'Studied large language models and prompt engineering.',

      'Analyzed RAG, grounding and fine-tuning concepts.',

      'Explored AI security, risks and hardening.',

      'Designed an interactive HTML presentation and ERP demonstration.'

    ],

    tech: [

      'SAP',
      'ERP',
      'Generative AI',
      'LLMs',
      'RAG',
      'Prompt Engineering',
      'HTML',
      'CSS',
      'JavaScript'

    ],

    icon: 'ingot',

    tint: '#0099dd',

  },


  // PROJECT 10

  {
    title: 'Dolibarr ERP & CRM',

    type: 'Enterprise Information Systems',

    year: '2026',

    summary:
      'An academic exploration of enterprise management and business process automation using Dolibarr ERP and CRM.',

    highlights: [

      'Installed and explored the Dolibarr platform.',

      'Studied ERP and CRM functionalities.',

      'Explored customer and product management.',

      'Analyzed the potential of business process automation.',

      'Evaluated the benefits and limitations of integrated enterprise systems.'

    ],

    tech: [

      'Dolibarr',
      'ERP',
      'CRM',
      'Business Processes',
      'Information Systems'

    ],

    icon: 'chest',

    tint: '#f0a020',

  },


  // PROJECT 11

  {
    title: 'Web Testing Automation',

    type: 'Software Quality & Testing',

    year: '2026',

    summary:
      'A software testing project focused on validating web application functionalities through manual and automated testing.',

    highlights: [

      'Performed manual functional testing.',

      'Developed automated test scripts using Python and Selenium.',

      'Tested web interactions and application behavior.',

      'Captured screenshots as testing evidence.',

      'Documented test procedures and results.'

    ],

    tech: [

      'Python',
      'Selenium',
      'Chrome WebDriver',
      'Manual Testing',
      'Automated Testing',
      'VS Code'

    ],

    icon: 'pickaxe',

    tint: '#43b02a',

  },


  // PROJECT 12

  {
    title: 'UserDepartment',

    type: 'Web Application Development',

    year: '2026',

    summary:
      'A web application project focused on user and department management using Angular and backend API integration.',

    highlights: [

      'Created Angular components and services.',

      'Implemented reactive forms and input validation.',

      'Worked with user creation and modification functionalities.',

      'Configured HTTP communication with a backend API.'

    ],

    tech: [

      'Angular',
      'TypeScript',
      'HTML',
      'CSS',
      'Reactive Forms',
      'REST APIs'

    ],

    icon: 'brush',

    tint: '#dd0031',

  },


  // PROJECT 13

  {
    title: 'Tounes GreenGuard',

    type: 'AI & Circular Economy',

    year: '2026',

    summary:
      'An environmental initiative exploring how artificial intelligence can improve recycling and waste management within a circular economy.',

    highlights: [

      'Analyzed the role of AI in recycling optimization.',

      'Explored intelligent waste management solutions.',

      'Connected the initiative with Sustainable Development Goals 11, 12 and 13.'

    ],

    tech: [

      'Artificial Intelligence',
      'Circular Economy',
      'Waste Management',
      'Sustainable Development'

    ],

    icon: 'sapling',

    tint: '#81c784',

  },


  // PROJECT 14

  {
    title: 'Android Authentication App',

    type: 'Mobile Development',

    year: '2026',

    summary:
      'An Android application implementing user registration, login and local data storage.',

    highlights: [

      'Developed registration and login interfaces.',

      'Implemented local user data storage using SQLite.',

      'Designed navigation between authentication and home screens.',

      'Practiced Android application development using Java and XML.'

    ],

    tech: [

      'Java',
      'XML',
      'Android Studio',
      'SQLite'

    ],

    icon: 'book',

    tint: '#3ddc84',

  },


  // PROJECT 15

  {
    title: 'Minecraft Interactive Portfolio',

    type: 'Creative Web Development',

    year: '2026',

    summary:
      'An interactive personal portfolio inspired by the Minecraft universe, presenting academic projects, professional experience and technical skills through an immersive pixel-art interface.',

    highlights: [

      'Personalized a Minecraft-inspired Angular portfolio.',

      'Adapted portfolio content to present my professional profile.',

      'Explored canvas-based animations and pixel-art interfaces.',

      'Integrated background music and interactive navigation.'

    ],

    tech: [

      'Angular',
      'TypeScript',
      'HTML',
      'CSS',
      'Canvas API',
      'GitHub Pages'

    ],

    status: 'In progress',

    icon: 'pickaxe',

    tint: '#65a936',

  },

];


// ==========================================
// 8. CERTIFICATIONS & ACHIEVEMENTS
// ==========================================

export const awards: Award[] = [

  {
    place: 'Certification',

    event: 'NVIDIA Deep Learning Institute',

    year: '',

    project:
      'Building LLM Applications with Prompt Engineering',

    tier: 'advancement',
  },

  {
    place: 'Certification',

    event: 'NVIDIA Deep Learning Institute',

    year: '',

    project:
      'Fundamentals of Deep Learning',

    tier: 'advancement',
  },

  {
    place: 'Certification',

    event: 'IBM SkillsBuild',

    year: '',

    project:
      'Artificial Intelligence Fundamentals',

    tier: 'advancement',
  },

  {
    place: 'Certification',

    event: 'DataCamp',

    year: '',

    project:
      'Introduction to Java',

    tier: 'advancement',
  },

  {
    place: 'Certification',

    event: 'DataCamp',

    year: '',

    project:
      'Data Analyst in Power BI',

    tier: 'advancement',
  },

  {
    place: 'Certification',

    event: 'Cisco Networking Academy',

    year: '',

    project:
      'Introduction to Cybersecurity',

    tier: 'advancement',
  },

  {
    place: 'Certification',

    event: 'Cisco Networking Academy',

    year: '',

    project:
      'Introduction to Data Science',

    tier: 'advancement',
  },

];


// ==========================================
// 9. COMMUNITY & LEADERSHIP
// ==========================================

export const leadership = {

  org: 'ATIA Club',

  role: 'Club Member',

  period: '',

  members: 0,

  description:
    'Participated in club activities, event organization and mentoring. Developed teamwork, communication, collaboration and organizational skills through community engagement.',

};


// ==========================================
// 10. TECHNICAL SKILLS
// ==========================================

export const skills: SkillGroup[] = [

  // PROGRAMMING LANGUAGES

  {
    name: 'Programming Languages',

    icon: 'book',

    items: [

      {
        name: 'Java',
        color: '#e76f00'
      },

      {
        name: 'Python',
        color: '#3776ab'
      },

      {
        name: 'TypeScript',
        color: '#3178c6'
      },

      {
        name: 'JavaScript',
        color: '#f7df1e'
      },

      {
        name: 'SQL',
        color: '#b0b0b0'
      },

      {
        name: 'PL/SQL',
        color: '#f80000'
      },

      {
        name: 'C#',
        color: '#68217a'
      },

    ],
  },


  // BACKEND DEVELOPMENT

  {
    name: 'Backend Development',

    icon: 'ingot',

    items: [

      {
        name: 'Spring Boot',
        color: '#6db33f'
      },

      {
        name: 'Spring Data JPA',
        color: '#5a9e3a'
      },

      {
        name: 'FastAPI',
        color: '#009688'
      },

      {
        name: 'REST APIs',
        color: '#55ffff'
      },

      {
        name: 'Maven',
        color: '#c71a36'
      },

    ],
  },


  // FRONTEND DEVELOPMENT

  {
    name: 'Frontend Development',

    icon: 'brush',

    items: [

      {
        name: 'Angular',
        color: '#dd0031'
      },

      {
        name: 'HTML5',
        color: '#e34f26'
      },

      {
        name: 'CSS3',
        color: '#1572b6'
      },

      {
        name: 'JavaScript',
        color: '#f7df1e'
      },

      {
        name: 'Responsive Design',
        color: '#38bdf8'
      },

    ],
  },


  // MOBILE DEVELOPMENT

  {
    name: 'Mobile Development',

    icon: 'star',

    items: [

      {
        name: 'Android Studio',
        color: '#3ddc84'
      },

      {
        name: 'Android Java',
        color: '#e76f00'
      },

      {
        name: 'XML',
        color: '#ff6600'
      },

      {
        name: 'Firebase Authentication',
        color: '#ffca28'
      },

      {
        name: 'Cloud Firestore',
        color: '#ffa000'
      },

    ],
  },


  // DATABASES

  {
    name: 'Databases',

    icon: 'chest',

    items: [

      {
        name: 'PostgreSQL',
        color: '#4a8bc2'
      },

      {
        name: 'MySQL',
        color: '#f29111'
      },

      {
        name: 'SQLite',
        color: '#57a8d8'
      },

      {
        name: 'Cloud Firestore',
        color: '#ffca28'
      },

      {
        name: 'Database Design',
        color: '#55ffff'
      },

    ],
  },


  // BUSINESS INTELLIGENCE

  {
    name: 'Business Intelligence',

    icon: 'chest',

    items: [

      {
        name: 'Power BI',
        color: '#f2c811'
      },

      {
        name: 'DAX',
        color: '#e8b923'
      },

      {
        name: 'Deneb',
        color: '#7f52ff'
      },

      {
        name: 'Data Visualization',
        color: '#38bdf8'
      },

      {
        name: 'Data Analytics',
        color: '#55c94a'
      },

      {
        name: 'KPI Dashboards',
        color: '#ffaa00'
      },

    ],
  },


  // DATA ENGINEERING

  {
    name: 'Data Engineering',

    icon: 'pickaxe',

    items: [

      {
        name: 'Talend',
        color: '#ff6d70'
      },

      {
        name: 'ETL',
        color: '#4ee6e6'
      },

      {
        name: 'Data Warehouse',
        color: '#a78bfa'
      },

      {
        name: 'Star Schema',
        color: '#ffda48'
      },

      {
        name: 'Data Cleaning',
        color: '#55c94a'
      },

      {
        name: 'Data Integration',
        color: '#4a8bc2'
      },

    ],
  },


  // ARTIFICIAL INTELLIGENCE

  {
    name: 'Artificial Intelligence',

    icon: 'orb',

    items: [

      {
        name: 'AI-Powered Applications',
        color: '#55c94a'
      },

      {
        name: 'Generative AI',
        color: '#a78bfa'
      },

      {
        name: 'Prompt Engineering',
        color: '#2fbfa5'
      },

      {
        name: 'LLM Fundamentals',
        color: '#7f52ff'
      },

      {
        name: 'RAG Fundamentals',
        color: '#e05ad6'
      },

      {
        name: 'Deep Learning Fundamentals',
        color: '#76b900'
      },

      {
        name: 'Recommendation Systems',
        color: '#38bdf8'
      },

    ],
  },


  // ENTERPRISE SYSTEMS

  {
    name: 'Enterprise Information Systems',

    icon: 'ingot',

    items: [

      {
        name: 'ERP',
        color: '#0099dd'
      },

      {
        name: 'CRM',
        color: '#ff7043'
      },

      {
        name: 'SAP Business AI',
        color: '#008fd3'
      },

      {
        name: 'Dolibarr',
        color: '#ffaa00'
      },

      {
        name: 'Business Process Management',
        color: '#55c94a'
      },

      {
        name: 'Business Analysis',
        color: '#a78bfa'
      },

    ],
  },


  // SOFTWARE TESTING

  {
    name: 'Software Quality & Testing',

    icon: 'pickaxe',

    items: [

      {
        name: 'Selenium',
        color: '#43b02a'
      },

      {
        name: 'Manual Testing',
        color: '#55ffff'
      },

      {
        name: 'Automated Testing',
        color: '#ff7043'
      },

      {
        name: 'Postman',
        color: '#ff6c37'
      },

      {
        name: 'Functional Testing',
        color: '#a78bfa'
      },

    ],
  },


  // DEVELOPMENT TOOLS

  {
    name: 'Development Tools',

    icon: 'pickaxe',

    items: [

      {
        name: 'Git',
        color: '#f05032'
      },

      {
        name: 'GitHub',
        color: '#d0d0d0'
      },

      {
        name: 'Visual Studio Code',
        color: '#007acc'
      },

      {
        name: 'Spring Tool Suite',
        color: '#6db33f'
      },

      {
        name: 'Android Studio',
        color: '#3ddc84'
      },

      {
        name: 'pgAdmin 4',
        color: '#4a8bc2'
      },

      {
        name: 'Postman',
        color: '#ff6c37'
      },

      {
        name: 'Talend Open Studio',
        color: '#ff6d70'
      },

    ],
  },


  // SOFTWARE ENGINEERING

  {
    name: 'Software Engineering Concepts',

    icon: 'dust',

    items: [

      {
        name: 'OOP',
        color: '#ff3b3b'
      },

      {
        name: 'MVC Architecture',
        color: '#ffaa00'
      },

      {
        name: 'UML',
        color: '#55ffff'
      },

      {
        name: 'Scrum',
        color: '#55c94a'
      },

      {
        name: 'Agile Methodology',
        color: '#a78bfa'
      },

      {
        name: 'API Integration',
        color: '#ff55ff'
      },

      {
        name: 'Project Management',
        color: '#38bdf8'
      },

    ],
  },


  // SOFT SKILLS

  {
    name: 'Soft Skills',

    icon: 'sapling',

    items: [

      {
        name: 'Teamwork',
        color: '#55c94a'
      },

      {
        name: 'Communication',
        color: '#38bdf8'
      },

      {
        name: 'Creativity',
        color: '#ff55ff'
      },

      {
        name: 'Problem Solving',
        color: '#ffaa00'
      },

      {
        name: 'Adaptability',
        color: '#a78bfa'
      },

      {
        name: 'Time Management',
        color: '#55ffff'
      },

      {
        name: 'Continuous Learning',
        color: '#ffda48'
      },

    ],
  },

];
