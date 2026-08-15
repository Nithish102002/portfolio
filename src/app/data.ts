export interface SkillGroup {
  category: string;
  icon: 'code' | 'server' | 'database';
  items: { name: string; logo: string }[];
}

export interface ExperiencePoint {
  name: string;
  period: string;
  logo: string;
  points: string[];
}

export interface ExperienceEntry {
  role: string;
  company: string;
  period: string;
  current: boolean;
  logo: string;
  url: string;
  points: string[];
  highlights: ExperiencePoint[];
}

export interface OrganizationRole {
  title: string;
  period: string;
  current: boolean;
  points: string[];
  highlights: ExperiencePoint[];
}

export interface OrganizationEntry {
  company: string;
  logo: string;
  url: string;
  roles: OrganizationRole[];
}

export interface EducationEntry {
  degree: string;
  school: string;
  score: string;
  period: string;
}

export interface Stat {
  value: number;
  suffix: string;
  label: string;
}

export interface Highlight {
  icon: string;
  title: string;
  detail: string;
}

export const data = {
  profile: {
    name: 'NITHISH BABU G',
    initials: 'NB',
    photo: 'profile.jpg',
    role: 'Junior Software Developer',
    brief:
      'A motivated and detail-oriented individual with a passion for learning, problem-solving, and creating effective solutions. Committed to continuous improvement, taking on new challenges, and delivering quality results with consistency and dedication.',
    summary:
      'Motivated software developer with hands-on experience in Java, Spring Boot, Microservices, SQL, and PL/SQL through enterprise application development. Strong knowledge of backend development, REST APIs, database integration, and secure application design. Eager to contribute technical skills, continuously learn, and deliver high-quality software solutions.',
    points: [
      'Hands-on experience in Java, Spring Boot, and Microservices through enterprise application development.',
      'Experience in Angular for building responsive and interactive web applications.',
      'Strong understanding of backend development, REST APIs, database integration, and secure application design.',
      'Skilled in SQL and PL/SQL, including optimized queries, stored procedures, functions, and triggers.',
      'Passionate about continuous learning, problem-solving, and delivering reliable, high-quality software solutions.',
    ],
    email: 'nithishbabu102002@gmail.com',
    phone: '+91 9994273471',
    location: 'Salem, Tamil Nadu, India',
    github: '',
    linkedin: '',
  },
  highlights: [
    {
      icon: 'server',
      title: 'Software Development',
      detail: 'Building reliable, scalable applications with clean architecture and maintainable code.',
    },
    {
      icon: 'target',
      title: 'REST APIs',
      detail: 'Designing and integrating secure, reliable REST APIs for seamless communication between systems.',
    },
    {
      icon: 'shield',
      title: 'Secure Design',
      detail: 'Applying authentication, authorization, RBAC, and protection against common vulnerabilities.',
    },
    {
      icon: 'database',
      title: 'SQL & PL/SQL',
      detail: 'Writing efficient queries, stored procedures, functions, and triggers for reliable data management.',
    },
  ] as Highlight[],
  stats: [
    { value: 4, suffix: '+', label: 'Enterprise Projects' },
    { value: 6, suffix: '+', label: 'Technologies' },
    { value: 3, suffix: '', label: 'Core Skill Areas' },
    { value: 1, suffix: '+', label: 'Year Experience' },
  ] as Stat[],
  skills: [
    {
      category: 'Front-End',
      icon: 'code',
      items: [{ name: 'Angular', logo: 'logos/angular.ico' }],
    },
    {
      category: 'Back-End',
      icon: 'server',
      items: [
        { name: 'Java', logo: 'logos/java.png' },
        { name: 'Spring Boot', logo: 'logos/springboot.jpeg' },
      ],
    },
    {
      category: 'Database',
      icon: 'database',
      items: [
        { name: 'SQL', logo: 'logos/sql.png' },
        { name: 'PL/SQL', logo: 'logos/plsql.png' },
      ],
    },
  ] as SkillGroup[],
  experience: [
    {
      role: 'Internship — Software Developer',
      company: 'Botsedge Technology Pvt Ltd',
      period: 'Jul 2025 – Sep 2025',
      current: false,
      logo: 'logos/Botsedge.png',
      url: 'https://botsedge.ai/',
      points: [
        'Gained hands-on experience in Core Java, OOP, JDBC, SQL, and PL/SQL through database-driven application development.',
        'Developed optimized SQL queries, stored procedures, functions, and triggers for efficient backend processing.',
      ],
      highlights: [],
    },
    {
      role: 'Junior Software Developer',
      company: 'Botsedge Technology Pvt Ltd',
      period: 'Oct 2025 – Present',
      current: true,
      logo: 'logos/Botsedge.png',
      url: 'https://botsedge.ai/',
      points: [],
      highlights: [
        {
          name: 'Abu Dhabi Islamic Bank (ADIB) — Digital Onboarding & KYC Renewal Platform',
          period: 'Oct 2025 – Feb 2026',
          logo: 'logos/ADIB.png',
          points: [
            'Developed a digital onboarding and compliance platform supporting customer due diligence and KYC renewal.',
            'Integrated OCR for document verification and REST APIs with FCCM, AMBIT, and ETHIX to retrieve customer information, pre-fill application data, and support AML screening, sanction checks, and risk assessment.',
            'Developed REST APIs to transmit customer onboarding data to CRM and trigger downstream processing following business approval.',
            'Implemented scheduler-based notification services for KYC renewal reminders, automated emails, escalation workflows, and account restrictions based on expiry policies.',
          ],
        },
        {
          name: 'Access Manager',
          period: 'Mar 2026 – Jun 2026',
          logo: 'logos/AccessManager.png',
          points: [
            'Developed an Access Manager module for authentication, JWT generation and validation, role-based authorization, and centralized security.',
            'Implemented secure login, user management, role management, and access control.',
            'Enforced role-based and endpoint-level authorization with Spring Security.',
            'Managed token refresh, expiry, and lifecycle to protect user sessions.',
          ],
        },
        {
          name: 'Microfinance Loan Management System',
          period: 'Jul 2026 – Present',
          logo: 'logos/Microfinance.png',
          points: [
            'Contributed to a Microfinance Loan Management System for managing the end-to-end loan process.',
            'Worked on customer and group management, loan processing, disbursement, repayments, interest calculation, penalties, prepayments, and loan closure.',
            'Designed and integrated REST APIs connecting loan processes with core banking and reporting systems.',
            'Implemented business rules for interest calculation, penalties, and prepayments to support accurate loan processing.',
            'Added automated workflows and notifications to improve operational efficiency and reduce manual processing.',
          ],
        },
      ],
    },
  ] as ExperienceEntry[],
  organizations: [
    {
      company: 'BOTSEDGE TECHNOLOGY PRIVATE LIMITED',
      logo: 'logos/Botsedge.png',
      url: 'https://botsedge.ai/',
      roles: [
        {
          title: 'Internship — Software Developer',
          period: 'Jul 2025 – Sep 2025',
          current: false,
          points: [
            'Gained hands-on experience in Core Java, OOP, JDBC, SQL, and PL/SQL through database-driven application development.',
            'Developed optimized SQL queries, stored procedures, functions, and triggers for efficient backend processing.',
          ],
          highlights: [],
        },
        {
          title: 'Junior Software Developer',
          period: 'Oct 2025 – Present',
          current: true,
          points: [],
          highlights: [
            {
              name: 'Abu Dhabi Islamic Bank (ADIB) — Digital Onboarding & KYC Renewal Platform',
              period: 'Oct 2025 – Feb 2026',
              logo: 'logos/ADIB.png',
              points: [
                'Developed a digital onboarding and compliance platform supporting customer due diligence and KYC renewal.',
                'Integrated OCR for document verification and REST APIs with FCCM, AMBIT, and ETHIX to retrieve customer information, pre-fill application data, and support AML screening, sanction checks, and risk assessment.',
                'Developed REST APIs to transmit customer onboarding data to CRM and trigger downstream processing following business approval.',
                'Implemented scheduler-based notification services for KYC renewal reminders, automated emails, escalation workflows, and account restrictions based on expiry policies.',
              ],
            },
            {
              name: 'Access Manager',
              period: 'Mar 2026 – Jun 2026',
              logo: 'logos/AccessManager.png',
              points: [
                'Developed an Access Manager module for authentication, JWT generation and validation, role-based authorization, and centralized security.',
                'Implemented secure login, user management, role management, and access control.',
                'Enforced role-based and endpoint-level authorization with Spring Security.',
                'Managed token refresh, expiry, and lifecycle to protect user sessions.',
              ],
            },
            {
              name: 'Microfinance Loan Management System',
              period: 'Jul 2026 – Present',
              logo: 'logos/Microfinance.png',
              points: [
                'Contributed to a Microfinance Loan Management System for managing the end-to-end loan process.',
                'Worked on customer and group management, loan processing, disbursement, repayments, interest calculation, penalties, prepayments, and loan closure.',
                'Designed and integrated REST APIs connecting loan processes with core banking and reporting systems.',
                'Implemented business rules for interest calculation, penalties, and prepayments to support accurate loan processing.',
                'Added automated workflows and notifications to improve operational efficiency and reduce manual processing.',
              ],
            },
          ],
        },
      ],
    },
  ] as OrganizationEntry[],
  education: [
    {
      degree: 'Bachelor of Technology in Information Technology',
      school: 'University College of Engineering, BIT Campus, Trichy',
      score: 'CGPA : 7.99',
      period: 'Nov 2020 – Jun 2024',
    },
  ] as EducationEntry[],
};
