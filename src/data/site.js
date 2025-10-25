import avatar from './Avisek_Selfie.jpg'

export const site = {
  name: 'Avisek Samanta',
  role: 'Frontend Developer / Software Engineer',
  location: 'Bangalore, India',
  bio: `Creative and detail-oriented Frontend Developer with strong proficiency in JavaScript and SAPUI5. Experienced in developing scalable, user-centric applications integrated with enterprise systems. Demonstrated ability to deliver high-performance UIs using modern development practices.`,
  email: 'avisek.samanta.professional@gmail.com',
  avatar: avatar,
  socials: [
    { label: 'GitHub', href: 'https://github.com/' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/avisek-samanta-907b00278/' }
  ],
  skills: [
    'JavaScript','SAPUI5','SAP Fiori','HTML','CSS','React','Vite','Tailwind',
    'WordPress','jQuery','Git','C++','Python','Java','SQL','XML','VS Code','Excel (Advanced)'
  ],
  projects: [
    {
      title: 'Warehouse Inventory App',
      description: 'SAPUI5 + OData app with barcode scanning, invoice printing, and stock tracking for warehouse operations.',
      tags: ['SAPUI5','OData','Barcode'],
      link: '',
      repo: ''
    },
    {
      title: 'Field Support App',
      description: 'SAP UI5 MDK hybrid application with offline support and REST integration for field teams.',
      tags: ['SAP UI5 MDK','Mobile','Offline'],
      link: '',
      repo: ''
    },
    {
      title: 'Responsive WordPress Sites',
      description: 'Multiple custom WordPress websites with interactive JavaScript features and improved engagement.',
      tags: ['WordPress','JavaScript','jQuery'],
      link: '',
      repo: ''
    }
  ],
  experience: [
    { company: 'Deloitte', role: 'Frontend Engineer (Analyst)', period: 'Jul 2023 — Present', bullets: [
      'Designed SAPUI5 interfaces for enterprise applications.',
      'Delivered a SAP UI5 MDK cross‑platform app supporting field operations.',
      'Built OData services for real‑time frontend data interaction.',
      'Customized Fiori UIs for consistency and accessibility.',
      'Debugged SAP Fiori apps during go‑live, ensuring stability.',
      'Led SAPUI5 apps for barcode scanning, inventory tracking, and invoice printing.'
    ]},
    { company: 'Freelance', role: 'Frontend Developer', period: 'Jan 2023 — Jun 2023', bullets: [
      'Developed responsive WordPress sites using HTML, CSS, and JavaScript.',
      'Integrated dynamic content and interactivity using JavaScript and jQuery.',
      'Automated Excel workflows with advanced formulas and scripting.'
    ]}
  ],
  education: [
    {
      school: 'Kalinga Institute of Industrial Technology',
      degree: 'B.Tech, Computer Science and Engineering',
      period: 'Jul 2019 — Jun 2023'
    },
    {
      school: 'Disari Public School',
      degree: 'Higher Secondary',
      period: 'Mar 2017 — Mar 2019'
    }
  ],
  languages: [
    {name: 'Bengali', level: 'Native'},
    {name: 'Hindi', level: 'Fluent'},
    {name: 'English', level: 'Fluent'}
  ]
}
