// Single source of truth for all portfolio content.
// Edit this file to update the site — the client renders whatever the API returns.

export const profile = {
  name: 'Narugondla Vishnuvardhan',
  shortName: 'Vishnu',
  role: 'Associate Software Engineer',
  headline: 'Full Stack Developer',
  tagline:
    'Full stack developer building web apps with JavaScript, React and Node.js, and enterprise solutions on SharePoint Online and SPFx.',
  location: 'Hyderabad, India',
  phone: '+91 93923 47220',
  email: 'narugondla.vishnu@gmail.com',
  linkedin: 'https://www.linkedin.com/in/vishnuvardhan-narugondla/',
  github: 'https://github.com/vishnu6960',
  hackerrank: 'https://www.hackerrank.com/profile/vishnu6960',
  photo: '/images/profile.jpg',
  experienceYears: 2,
  summary:
    'Full stack developer with 2 years of experience building web applications with JavaScript, TypeScript, React.js, Node.js and Express.js. I work across the stack, from reusable React components and responsive interfaces to REST APIs and MongoDB/SQL data layers, and I build enterprise solutions on SharePoint Online and the SharePoint Framework (SPFx) for clients such as Novartis. I enjoy turning business requirements into well-engineered, scalable products, and I care about clean code, debugging and performance.',
  // Shown on the About page as "What I'm exploring now".
  exploring: {
    intro:
      'Beyond my day-to-day full stack work, I’m growing into cloud and AI, learning how to deploy, scale and add intelligence to the applications I build.',
    items: [
      {
        title: 'Microsoft Azure',
        detail: 'Cloud hosting, App Service, Azure Functions and storage for deploying and scaling full stack apps.'
      },
      {
        title: 'AI & LLM Integration',
        detail: 'Building AI-powered features (chat, summarisation, smart search) into web apps through LLM APIs.'
      },
      {
        title: 'Cloud-native Node.js',
        detail: 'Serverless APIs, environment-based configuration and CI/CD pipelines for production-ready services.'
      }
    ]
  },
  highlights: [
    { value: '2+', label: 'Years of experience' },
    { value: '8', label: 'Projects built' },
    { value: '30%', label: 'Faster API responses' },
    { value: '95%', label: 'On-time ticket delivery' }
  ],
  // "What I do" cards on the home page.
  services: [
    {
      icon: 'code',
      title: 'Full Stack Development',
      detail: 'Responsive React front ends with Node.js / Express REST APIs and MongoDB or SQL data layers.',
      tags: ['JavaScript', 'TypeScript', 'React.js', 'Node.js', 'Express.js', 'MongoDB']
    },
    {
      icon: 'briefcase',
      title: 'SharePoint & SPFx Solutions',
      detail: 'Enterprise apps on SharePoint Online: SPFx web parts, React components, customised lists, libraries and views.',
      tags: ['SharePoint Online', 'SPFx', 'React.js', 'REST APIs']
    },
    {
      icon: 'globe',
      title: 'Cloud & AI (exploring)',
      detail: 'Learning to deploy and scale apps on Microsoft Azure and to add AI-powered features through LLM APIs.',
      tags: ['Microsoft Azure', 'AI / LLM APIs']
    }
  ],
  skills: [
    { category: 'Languages', items: ['JavaScript (ES6+)', 'TypeScript', 'SQL'] },
    { category: 'Frontend', items: ['React.js', 'Redux', 'HTML5', 'CSS3', 'Bootstrap'] },
    { category: 'Backend', items: ['Node.js', 'Express.js', 'REST APIs', 'JSON'] },
    { category: 'SharePoint & Microsoft 365', items: ['SharePoint Online', 'SPFx', 'SPFx Web Parts', 'SharePoint Lists & Libraries'] },
    { category: 'Databases', items: ['MongoDB', 'SQL'] },
    { category: 'Tools', items: ['Git', 'VS Code', 'JIRA', 'Azure Boards'] },
    { category: 'Currently learning', items: ['Microsoft Azure', 'AI / LLM APIs'] }
  ],
  experience: [
    {
      role: 'Associate Software Engineer',
      company: 'STIC SOFT E-Solutions Pvt Ltd',
      period: 'Feb 2025 — Present',
      location: 'Hyderabad, India',
      points: [
        'Build full stack features with React.js, TypeScript and REST APIs for enterprise clients, including SharePoint Online solutions and SPFx web parts.',
        'Own features end to end: requirements, design, development, testing, UAT and production deployment.',
        'Built a MERN application (MongoDB, Express.js, React.js, Node.js) with authentication and password-recovery APIs.',
        'Work directly with clients to gather requirements, analyse issues and resolve business problems.',
        'Recognised with the Star of the Month award and a client appreciation certificate from Novartis.'
      ]
    },
    {
      role: 'Web Development Trainee',
      company: 'Web Development Training Program',
      period: '2022 — 2023',
      location: 'India',
      points: [
        'Completed structured training in HTML, CSS, Bootstrap, JavaScript, React, DBMS and PHP basics.',
        'Built and presented a final project applying the full front-end stack.',
        'Completed a one-month internship in web development and design.'
      ]
    }
  ],
  // Project categories, in display order.
  projectCategories: [
    {
      id: 'professional',
      title: 'Professional Projects',
      description: 'Enterprise SharePoint Online, SPFx and full stack MERN solutions delivered at STIC SOFT E-Solutions.'
    },
    {
      id: 'personal',
      title: 'Personal Web Development Projects',
      description: 'Side projects built to sharpen my React, JavaScript and API skills. Each one has a live demo.'
    }
  ],
  projects: [
    {
      slug: 'pmoaas',
      category: 'professional',
      featured: true,
      title: 'Project Management Organization as a Service',
      shortTitle: 'PMOaaS',
      type: 'Enterprise · SharePoint & SPFx',
      summary:
        'An enterprise project-management platform on SharePoint Online, built with SPFx web parts, React + TypeScript and REST API integrations.',
      stack: ['SPFx', 'SharePoint', 'React.js', 'TypeScript', 'REST APIs', 'JavaScript'],
      metric: { value: '30%', label: 'lower API response time' },
      points: [
        'Developed React components using TypeScript to deliver a smooth and responsive user experience.',
        'Developed and integrated RESTful APIs, decreasing API response time by 30%.',
        'Worked on SharePoint Online web parts, React components and SPFx web parts.',
        'Communicated with clients for requirement gathering, analysis and resolving business issues.',
        'Implemented new features and code enhancements to improve user experience and functionality.',
        'Performed debugging and troubleshooting to identify and resolve application issues.'
      ]
    },
    {
      slug: 'resource-management-tool',
      category: 'professional',
      featured: true,
      title: 'Resource Management Tool',
      shortTitle: 'RMT',
      type: 'Enterprise · SharePoint Online',
      summary:
        'A SharePoint-based tool for planning and tracking resources, with a React front end and customised SharePoint lists, libraries and views.',
      stack: ['SharePoint', 'React.js', 'TypeScript', 'REST APIs', 'JavaScript'],
      metric: { value: '95%', label: 'on-time task completion' },
      points: [
        'Worked across every phase of delivery: requirements gathering, analysis, design, development, testing, UAT and production deployment.',
        'Customised SharePoint lists and document libraries, created views and migrated lists.',
        'Managed a ticket-based system, ensuring 95% on-time task completion.',
        'Collaborated with the team to refine requirements and build new features, improving functionality and user experience.'
      ]
    },
    {
      slug: 'campus-hydras-sports',
      category: 'professional',
      featured: true,
      title: 'Campus Hydras Sports',
      shortTitle: 'Hydras',
      type: 'Full stack · MERN',
      summary:
        'A full-stack sports platform built on the MERN stack, with authentication, password recovery and a responsive UI.',
      stack: ['React.js', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs'],
      metric: { value: 'MERN', label: 'end-to-end ownership' },
      points: [
        'Developed responsive user interfaces using React.js for a seamless user experience.',
        'Built backend services and RESTful APIs using Node.js and Express.js.',
        'Integrated MongoDB for efficient data storage and database management.',
        'Implemented user authentication and Forgot Password functionality through backend APIs.',
        'Integrated frontend and backend services to ensure smooth application functionality.'
      ]
    },
    {
      slug: 'mystore-ecommerce',
      category: 'personal',
      featured: true,
      title: 'MyStore — E-Commerce Web App',
      shortTitle: 'MyStore',
      type: 'Personal · React + Redux',
      summary:
        'An online store with search, sorting and a real-time cart, built from reusable React components and powered by the DummyJSON API.',
      image: '/images/ecommerce.jpg',
      liveUrl: 'https://e-commerce-project-alpha-lovat.vercel.app/',
      repoUrl: 'https://github.com/vishnu6960/E-Commerce-Project',
      stack: ['React.js', 'Redux', 'JavaScript', 'Bootstrap', 'REST APIs', 'HTML5', 'CSS3'],
      metric: { value: 'Redux', label: 'real-time cart state' },
      points: [
        'Broke the UI into reusable React components, keeping the app modular and easy to extend.',
        'Managed cart and product state with Redux so product details and cart totals update in real time.',
        'Integrated the DummyJSON REST API to load product titles, prices, descriptions and images dynamically.',
        'Added product search and sorting for a realistic shopping experience.',
        'Deployed on Vercel.'
      ]
    },
    {
      slug: 'movie-pulse',
      category: 'personal',
      featured: true,
      title: 'Movie Pulse — Movie Explorer',
      shortTitle: 'Movies',
      type: 'Personal · JavaScript + API',
      summary:
        'Browse trending, popular, upcoming and top-rated movies, search by title and save favourites, all from a live movie API.',
      image: '/images/movies.jpg',
      liveUrl: 'https://vishnu6960.github.io/All-Movies-API/',
      repoUrl: 'https://github.com/vishnu6960/All-Movies-API',
      stack: ['JavaScript', 'REST APIs', 'HTML5', 'CSS3', 'Bootstrap'],
      metric: { value: '100+', label: 'movies with live data' },
      points: [
        'Fetches movie data dynamically from a REST API so the content is always current.',
        'Displays 100+ movies with posters, genres, release dates and ratings.',
        'Search bar lets users quickly find movies by title.',
        'Users can add movies to a "Your Favourites" list, with duplicate detection.',
        'Separate views for Trending, Popular, Now Playing, Upcoming and Top Rated.'
      ]
    },
    {
      slug: 'tic-tac-toe',
      category: 'personal',
      featured: true,
      title: 'Tic Tac Toe',
      shortTitle: 'TicTacToe',
      type: 'Personal · React',
      summary:
        'A two-player Tic Tac Toe game in React, with editable player names, a move log and real-time winner and draw detection.',
      image: '/images/tic-tac-toe.jpg',
      liveUrl: 'https://tic-tac-toe-with-react-one.vercel.app/',
      repoUrl: 'https://github.com/vishnu6960/tic-tac-toe_with_react',
      stack: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Bootstrap'],
      metric: { value: 'Live', label: 'winner & draw detection' },
      points: [
        'Built an interactive 3×3 game board with smooth player turns.',
        'Wrote the win-checking logic that evaluates every row, column and diagonal to declare a winner or draw in real time.',
        'Players can edit their names, and a move log records each selected square.',
        'Deployed on Vercel.'
      ]
    },
    {
      slug: 'typing-test',
      category: 'personal',
      title: 'Typing Speed Test',
      shortTitle: 'Typing',
      type: 'Personal · JavaScript',
      summary:
        'A timed typing test that measures words per minute and accuracy, with instant feedback and no sign-up.',
      image: '/images/typing-test.jpg',
      liveUrl: 'https://vishnu6960.github.io/Typing-test/',
      repoUrl: 'https://github.com/vishnu6960/Typing-test',
      stack: ['JavaScript', 'HTML5', 'CSS3'],
      metric: { value: 'WPM', label: 'speed + accuracy scoring' },
      points: [
        'Measures typing speed in words per minute (WPM) with immediate feedback.',
        'Runs on a 60-second countdown timer by default.',
        'Calculates accuracy as a percentage of correctly typed words versus errors.',
        'No sign-up or login, so users can start typing straight away (desktop view).'
      ]
    },
    {
      slug: 'currency-converter',
      category: 'personal',
      title: 'Currency Converter',
      shortTitle: 'FX',
      type: 'Personal · JavaScript + API',
      summary:
        'Converts between world currencies using live exchange rates, with results accurate to four decimal places.',
      image: '/images/currency-converter.jpg',
      liveUrl: 'https://vishnu6960.github.io/Currency_converter/',
      repoUrl: 'https://github.com/vishnu6960/Currency_converter',
      stack: ['JavaScript', 'REST APIs', 'HTML5', 'CSS3'],
      metric: { value: '4 dp', label: 'conversion accuracy' },
      points: [
        'Clean interface with base and target currency dropdowns and an amount field.',
        'Fetches live exchange rates from a currency API.',
        'Shows the converted amount instantly, accurate to 4 decimal places.'
      ]
    }
  ],
  certifications: [
    {
      title: 'JavaScript (Basic)',
      issuer: 'HackerRank',
      url: 'https://www.hackerrank.com/certificates/f043dfb506cb'
    },
    {
      title: 'Certificate of Training in Web Development',
      issuer: 'Web Development Training Program',
      url: 'https://drive.google.com/file/d/1IsmWVDHRLlZmIzlOdqQ08D3JwRAmPg4C/view?usp=drivesdk'
    },
    {
      title: 'One-Month Internship in Web Development & Design',
      issuer: 'Internship Certificate',
      url: 'https://drive.google.com/file/d/1IpAXqcs8ufXZCiXnkrBgFoQNIWi85CWu/view?usp=drivesdk'
    }
  ],
  education: [
    {
      degree: 'Bachelor of Technology — Information Technology',
      school: 'Sri Venkateswara College of Engineering, Tirupati',
      period: '2020 — 2024'
    },
    {
      degree: 'Board of Intermediate — MPC',
      school: 'Sir C.V. Raman Junior College, Tadipatri',
      period: '2018 — 2020'
    },
    {
      degree: '10th Standard',
      school: 'Sri Sarada Vidya Mandir',
      period: '2017 — 2018'
    }
  ],
  awards: [
    {
      title: 'Star of the Month',
      issuer: 'STIC SOFT E-Solutions Pvt Ltd',
      detail: 'For exceptional hard work and dedication on PMOaaS.'
    },
    {
      title: 'Client Appreciation Certificate',
      issuer: 'Novartis (Client)',
      detail: 'For outstanding contributions and commitment.'
    }
  ],
  languages: ['English', 'Telugu']
};
