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
    role: 'Software Developer',
    brief:
      'I build secure, scalable, and reliable enterprise applications using Java, Spring Boot, Angular, REST APIs, and SQL, with hands-on experience in backend development, application security, database integration, and system integration.',
    summary:
      'Motivated software developer with hands-on experience in Java, Spring Boot, Microservices, SQL, and PL/SQL through enterprise application development. Strong knowledge of backend development, REST APIs, database integration, and secure application design. Eager to contribute technical skills, continuously learn, and deliver high-quality software solutions.',
    about: [
      'Software Developer experienced in building enterprise applications and solving real-world business requirements.',
      'Strong focus on clean, maintainable, reliable, and efficient software solutions.',
      'Skilled in understanding complex requirements and translating them into practical application workflows.',
      'Detail-oriented problem solver with a focus on quality, performance, and continuous improvement.',
      'Committed to continuous learning, adapting to new technologies, and taking on challenging development opportunities.',
    ],
    email: 'nithishbabu102002@gmail.com',
    phone: '+91 9994273471',
    location: 'Salem, Tamil Nadu, India',
    github: '',
    linkedin: 'https://www.linkedin.com/in/nithish-babu-g-a82692373',
  },
  highlights: [
    {
      icon: 'server',
      title: 'Enterprise Application Development',
      detail:
        'Developing business-driven applications that integrate multiple systems, services, and workflows to support enterprise operations.',
    },
    {
      icon: 'shield',
      title: 'Secure Design',
      detail: 'Applying authentication, authorization, RBAC, and protection against common vulnerabilities.',
    },
    {
      icon: 'database',
      title: 'System Design',
      detail:
        'Designing end-to-end system architectures, application flows, and scalable database schemas with optimized SQL queries, procedures, and triggers.',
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
        'Developed database-driven application components using Core Java, JDBC, SQL, and PL/SQL.',
        'Developed and optimized SQL queries, stored procedures, functions, and triggers for backend processing.',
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
          period: 'Mar 2026 – Jul 2026',
          logo: 'logos/AccessManager.png',
          points: [
                'Developed a centralized Access Manager for client organizations, product mapping, user onboarding, and access management across multiple enterprise products.',
            'Implemented centralized user and role management, with product-based access and dynamic menus driven by assigned roles and permissions.',
            'Implemented JWT authentication and Spring Security authorization, exposing authentication APIs consumed by other products through WebClient, with centralized user identity management.',
            'Implemented password management, automated email notifications, audit logs, operational logs, exception logs, and login history for security and traceability.',
          ],
        },
        {
          name: 'A Bank — Loan Origination & Management System',
          period: 'Aug 2026 – Present',
          logo: 'logos/ABank.png',
          points: [
            'Developed a Retail and Corporate Banking Loan Origination & Management System with 4 core modules (LOS, LMS, Collateral, and Limits) to handle the complete loan process from application to post-approval management.',
            'Developed the LOS (Loan Origination System) module to handle customer onboarding, credit assessment, and security checks before loan approval.',
            'Developed the Collateral and Limits modules to manage collateral attachment and limit maintenance for customer loan accounts.',
            'Managed the LMS (Loan Management System) module and end-to-end workflows to handle the complete loan lifecycle after approval, from loan booking to loan closure.',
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
            'Developed database-driven application components using Core Java, JDBC, SQL, and PL/SQL.',
            'Developed and optimized SQL queries, stored procedures, functions, and triggers for backend processing.',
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
              period: 'Mar 2026 – Jul 2026',
              logo: 'logos/AccessManager.png',
              points: [
            'Developed a centralized Access Manager for client organizations, product mapping, user onboarding, and access management across multiple enterprise products.',
                'Implemented centralized user and role management, with product-based access and dynamic menus driven by assigned roles and permissions.',
                'Implemented JWT authentication and Spring Security authorization, exposing authentication APIs consumed by other products through WebClient, with centralized user identity management.',
                'Implemented password management, automated email notifications, audit logs, operational logs, exception logs, and login history for security and traceability.',
              ],
            },
            {
              name: 'A Bank — Loan Origination & Management System',
              period: 'Aug 2026 – Present',
              logo: 'logos/ABank.png',
              points: [
                'Developed a Retail and Corporate Banking Loan Origination & Management System with 4 core modules (LOS, LMS, Collateral, and Limits) to handle the complete loan process from application to post-approval management.',
                'Developed the LOS (Loan Origination System) module to handle customer onboarding, credit assessment, and security checks before loan approval.',
                'Developed the Collateral and Limits modules to manage collateral attachment and limit maintenance for customer loan accounts.',
                'Managed the LMS (Loan Management System) module and end-to-end workflows to handle the complete loan lifecycle after approval, from loan booking to loan closure.',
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
