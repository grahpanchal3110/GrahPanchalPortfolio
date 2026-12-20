export const profile = {
  firstName: 'Grah',
  lastName: 'Panchal',
  role: 'Full-Stack Developer',
  availability: 'Available for work',
  contactStatus: 'Open to full-stack and AI roles',
  email: 'grahpanchal3110@gmail.com',
  resume: '/Grah-Panchal-Resume.pdf',
  social: [
    { label: 'GitHub', url: 'https://github.com/grahpanchal3110', icon: 'gh' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/grah-panchal-919356230', icon: 'li' },
  ],
  location: 'Ahmedabad, IN',
  timeZone: 'Asia/Kolkata',
  intro: 'I’m Grah, a full-stack developer based in Ahmedabad, India.',
  about: [
    'I started with React interfaces. A chat app pulled me deeper into the backend, where I had to figure out how to keep messages and online status in sync. I’m currently learning AI through hands-on projects with Python and FastAPI.',
    'I’m driven by curiosity about how things work and how to make them better. My goal is to combine full-stack development with AI to build smarter, more useful applications.',
  ],
  degree: 'B.Tech in Information Technology',
  education: 'Gujarat Technological University · 2024 · 8.26 CGPA',
  languages: 'English, Hindi and Gujarati',
  skills: [
    { category: 'Frontend', items: 'React, Next.js, TypeScript, Redux, Tailwind CSS' },
    { category: 'Backend', items: 'Node.js, Express, MongoDB, Socket.IO, Redis' },
    { category: 'AI & tools', items: 'Python, FastAPI, Qdrant, Docker, GitHub Actions' },
  ],
};

export const experience = {
  dates: 'Jan 2024 – Present',
  location: 'Ahmedabad, India',
  role: 'Software Engineer',
  company: 'Bhavantu Software LLP',
  description:
    'I build ERP features for ready-mix concrete businesses and tools that help our development team automate repetitive work.',
  highlights: [
    {
      title: 'In-house ERP API & form generator',
      paragraphs: [
        {
          text: 'Many of our ERP forms needed similar code. I built a tool that turns a database schema into APIs and matching forms using our team’s templates.',
        },
        {
          label: 'Database setup.',
          text: 'After signing in, developers choose Node.js or .NET and enter a connection string. The tool supports MongoDB, SQL Server and MySQL, with Prisma as an ORM option for Node.js.',
        },
        {
          label: 'API generation.',
          text: 'The tool generates an API for each table or collection and preserves relationships. For a table like BranchMaster, the ZIP includes models, views, controllers, services and JavaScript files for the chosen stack.',
        },
        {
          label: 'Form preview.',
          text: 'Developers can adjust rows and columns in a live preview before exporting HTML, React or Next.js code. They add endpoints manually to keep internal API URLs out of the ZIP.',
        },
      ],
    },
    {
      title: 'Ready-mix concrete ERP',
      paragraphs: [
        {
          text: 'I worked on purchasing, sales and accounting workflows. For delivery challans, I built the form, controller and data access code. I also fixed a goods receipt save issue and tested the related production reports.',
        },
      ],
    },
    {
      title: 'Bhavantu RMC product website',
      paragraphs: [
        {
          text: 'I built the product website for Bhavantu’s ready-mix concrete ERP. Plant operators can explore features such as production tracking, dispatch and billing, then contact the team to request a demo.',
        },
      ],
      link: { label: 'Visit the RMC website', url: 'https://bhavantu-rmc-info-web.vercel.app/' },
    },
  ],
};
