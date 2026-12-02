/**
 * Central portfolio configuration for Ahan Vishwakarma.
 * All personal details, academics, skills, projects, credentials, and social links live here.
 */

export const portfolioData = {
  personal: {
    name: 'Ahan Vishwakarma',
    initials: 'AV',
    title: 'Artificial Intelligence Student | Aspiring AI Engineer | Python Developer',
    tagline:
      'Exploring Artificial Intelligence and building intelligent, practical solutions for real-world problems.',
    shortIntro:
      'B.Tech student specializing in Artificial Intelligence at SR Group of Institutions, Management and Technology. Focused on building strong foundations in Python, AI concepts, and interactive web applications.',
    institution: 'SR Group of Institutions, Management and Technology',
    degreeLabel: 'B.Tech in Artificial Intelligence',
    availability: 'Open to Internships & Collaborations',
    profileImage: './images/ahan-profile.jpg',
    isProfilePlaceholder: false,
    resumeUrl: './resume/Ahan_Vishwakarma_CV.pdf',
  },

  about: {
    paragraphs: [
      'I am a B.Tech student specializing in Artificial Intelligence (AI) at SR Group of Institutions, Management and Technology, with a strong curiosity for how intelligent systems reason, automate tasks, and solve meaningful real-world problems.',
      'My academic and technical journey centers on Python programming, core computer science fundamentals, Artificial Intelligence concepts, and interactive web development using HTML, CSS, and JavaScript.',
      'I am continuously learning emerging AI technologies, sharpening my problem-solving mindset, and building practical software projects that turn ideas into clean, usable applications.',
    ],
    quickFacts: [
      { label: 'Degree', value: 'B.Tech (Artificial Intelligence)' },
      { label: 'Institution', value: 'SR Group of Institutions' },
      { label: 'Primary Stack', value: 'Python, C/C++, Java, JS' },
      { label: 'Availability', value: 'Internships & Entry Roles' },
    ],
    focusAreas: [
      {
        title: 'Artificial Intelligence',
        description:
          'Studying core Artificial Intelligence concepts, neural architectures, and intelligent problem-solving.',
        accent: 'blue',
      },
      {
        title: 'Python & Core Programming',
        description:
          'Writing structured code across Python, C, C++, and Java alongside foundational libraries like NumPy and Pandas.',
        accent: 'cyan',
      },
      {
        title: 'Interactive Web Development',
        description:
          'Building responsive browser applications and games using HTML5, CSS3, and modern JavaScript.',
        accent: 'purple',
      },
    ],
  },

  education: {
    // Note: Overall CGPA is intentionally omitted until sufficient semester data is available.
    stats: [
      {
        id: 'sem1',
        label: 'Semester 1 SGPA',
        value: 8.0,
        decimals: 2,
        suffix: '',
        maxScale: '10.00',
        subtext: 'B.Tech AI',
        accent: 'cyan',
      },
      {
        id: 'sem2',
        label: 'Semester 2 SGPA',
        value: 7.23,
        decimals: 2,
        suffix: '',
        maxScale: '10.00',
        subtext: 'B.Tech AI',
        accent: 'blue',
      },
      {
        id: 'class12',
        label: 'Class 12th Score',
        value: 76,
        decimals: 0,
        suffix: '%',
        maxScale: '100%',
        subtext: 'Red Rose Public School',
        accent: 'purple',
      },
      {
        id: 'class10',
        label: 'Class 10th Score',
        value: 92,
        decimals: 0,
        suffix: '%',
        maxScale: '100%',
        subtext: 'Red Rose Public School',
        accent: 'cyan',
      },
    ],
    timeline: [
      {
        id: 'btech',
        period: 'Undergraduate (B.Tech)',
        level: 'College Education',
        institution: 'SR Group of Institutions, Management and Technology',
        specialization: 'Bachelor of Technology — Artificial Intelligence (AI)',
        status: 'Pursuing',
        scores: [
          { label: 'Semester 1 SGPA', valueText: '8.00 / 10.00', percentage: 80 },
          { label: 'Semester 2 SGPA', valueText: '7.23 / 10.00', percentage: 72.3 },
        ],
        note: 'Semester-wise SGPA is reported individually; overall CGPA will be added upon completion of further semesters.',
      },
      {
        id: 'class-12',
        period: 'Senior Secondary',
        level: 'Class 12th',
        institution: 'Red Rose Public School',
        specialization: 'Higher Secondary Education',
        status: 'Completed',
        scores: [{ label: 'Board Percentage', valueText: '76%', percentage: 76 }],
      },
      {
        id: 'class-10',
        period: 'Secondary School',
        level: 'Class 10th',
        institution: 'Red Rose Public School',
        specialization: 'Secondary Education',
        status: 'Completed',
        scores: [{ label: 'Board Percentage', valueText: '92%', percentage: 92 }],
      },
    ],
  },

  skills: [
    {
      id: 'programming',
      category: 'Programming & Web',
      subtitle: 'Core languages & frontend technologies',
      accent: 'blue',
      items: [
        { name: 'Python', proficiency: null },
        { name: 'C', proficiency: null },
        { name: 'C++', proficiency: null },
        { name: 'Java', proficiency: null },
        { name: 'HTML5', proficiency: null },
        { name: 'CSS3', proficiency: null },
        { name: 'JavaScript', proficiency: null },
        { name: 'React.js', proficiency: null },
        { name: 'Tailwind CSS', proficiency: null },
      ],
    },
    {
      id: 'ai',
      category: 'Artificial Intelligence',
      subtitle: 'Academic specialization & core concepts',
      accent: 'purple',
      items: [
        { name: 'Artificial Intelligence', proficiency: null },
        { name: 'Deep Learning', proficiency: null },
        { name: 'Neural Networks', proficiency: null },
        { name: 'Problem Solving', proficiency: null },
      ],
    },
    {
      id: 'libraries',
      category: 'Python Libraries',
      subtitle: 'Numerical & AI ecosystem',
      accent: 'cyan',
      items: [
        { name: 'NumPy', proficiency: null },
        { name: 'Pandas', proficiency: null },
        { name: 'Matplotlib', proficiency: null },
        { name: 'TensorFlow', proficiency: null },
        { name: 'PyTorch', proficiency: null },
      ],
    },
    {
      id: 'tools',
      category: 'Tools & Technologies',
      subtitle: 'Development environments & version control',
      accent: 'blue',
      items: [
        { name: 'Jupyter Notebook', proficiency: null },
        { name: 'Google Colab', proficiency: null },
        { name: 'Git', proficiency: null },
        { name: 'GitHub', proficiency: null },
        { name: 'VS Code', proficiency: null },
      ],
    },
  ],

  projects: [
    {
      id: 'campus-id-maker',
      title: 'Campus ID Maker',
      description:
        'A full-stack web application for colleges and students to design, customize, export (CR80 PNG, PDF, Print), manage, and QR-verify digital student identity cards.',
      highlights: [
        'Live 3D CR80 card studio with PNG, PDF & Print export',
        'QR-code identity verification & student/admin dashboards',
        'Node.js + Express + MongoDB API with JWT & Multer uploads',
      ],
      techStack: ['React.js', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB'],
      image: './images/project-campus-id.svg',
      githubUrl: 'https://github.com/ahanxmusic/campus-id-maker',
      liveDemoUrl: 'https://ahanxmusic.github.io/campus-id-maker/',
      category: 'Full-Stack App',
    },
    {
      id: 'sweet-crumbs-bakery',
      title: 'Sweet Crumbs Bakery',
      description:
        'A multi-page bakery storefront and ordering web application featuring an interactive menu, product quick-view modal, custom cake orders, slide-over cart drawer, and checkout flow.',
      highlights: [
        'Multi-page React storefront (Home, Menu, Custom Order, Contact)',
        'Slide-over shopping cart drawer & quick-view product modal',
        'Responsive design built with React, Vite & Tailwind CSS',
      ],
      techStack: ['React.js', 'Vite', 'Tailwind CSS', 'Lucide React'],
      image: './images/project-bakery.svg',
      githubUrl: 'https://github.com/ahanxmusic/sweet-crumbs-bakery',
      liveDemoUrl: 'https://ahanxmusic.github.io/sweet-crumbs-bakery/',
      category: 'E-Commerce UI',
    },
    {
      id: 'real-time-clock',
      title: 'Real-Time Analog Clock',
      description:
        'A live analog clock built with HTML, CSS, and JavaScript that synchronizes hour, minute, and second hands every second using the Date API and dynamic CSS rotation transforms.',
      highlights: [
        '1-second interval updates via JavaScript Date()',
        'Clean circular dial with cardinal hour markers',
        'Smooth CSS transform-origin hand rotation',
      ],
      techStack: ['HTML5', 'CSS3', 'JavaScript', 'DOM API'],
      image: './images/project-clock.svg',
      githubUrl: 'https://github.com/ahanxmusic/real-time-clock',
      liveDemoUrl: 'https://ahanxmusic.github.io/real-time-clock/',
      category: 'Web Application',
    },
    {
      id: 'tic-tac-toe',
      title: 'Tic Tac Toe',
      description:
        'An interactive two-player strategy game featuring turn tracking, automated winning-line detection with visual highlights, draw evaluation, and persistent session scorekeeping.',
      highlights: [
        'Automated 8-way win & draw state evaluation',
        'Live scoreboard for Player X, Draws, and Player O',
        'Restart round and full score reset controls',
      ],
      techStack: ['HTML5', 'CSS3', 'JavaScript', 'CSS Grid'],
      image: './images/project-tictactoe.svg',
      githubUrl: 'https://github.com/ahanxmusic/tic-tac-toe',
      liveDemoUrl: 'https://ahanxmusic.github.io/tic-tac-toe/',
      category: 'Interactive Game',
    },
    {
      id: 'rock-paper-scissors',
      title: 'Rock Paper Scissors',
      description:
        'A responsive Player vs Computer game featuring randomized computer move selection, animated move comparison arena, round result banners, and real-time score tracking.',
      highlights: [
        'Randomized computer opponent move engine',
        'Animated VS comparison arena & result feedback',
        'Responsive card layout with session score tracking',
      ],
      techStack: ['HTML5', 'CSS3', 'JavaScript', 'CSS Animations'],
      image: './images/project-rps.svg',
      githubUrl: 'https://github.com/ahanxmusic/rock-paper-scissors',
      liveDemoUrl: 'https://ahanxmusic.github.io/rock-paper-scissors/',
      category: 'Interactive Game',
    },
  ],

  certifications: [
    {
      id: 'parakram-hackathon-2026',
      category: 'Hackathons & Workshops',
      title: 'Parakram Hackathon 2026 — Participation',
      issuer: 'SR Institute of Management and Technology, Lucknow (SRGI)',
      status: 'Verified',
      date: '24 October 2026',
      certificateImage: './images/parakram-hackathon-2026.jpg',
      credentialUrl: '',
      description:
        'Participated as part of Team AAAS on the theme "Code Less. Create More. Build the Future", recognized for teamwork, creativity, and innovative problem-solving.',
    },
  ],

  socials: [
    {
      id: 'linkedin',
      name: 'LinkedIn',
      displayValue: 'linkedin.com/in/ahan-vishwakarma',
      url: 'https://www.linkedin.com/in/ahan-vishwakarma-a697a8381?utm_source=share_via&utm_content=profile&utm_medium=member_ios',
      description: 'Connect professionally & follow academic updates',
      accent: 'blue',
    },
    {
      id: 'github',
      name: 'GitHub',
      displayValue: 'github.com/ahanxmusic',
      url: 'https://github.com/ahanxmusic',
      description: 'Explore repositories, projects & source code',
      accent: 'purple',
    },
    {
      id: 'email',
      name: 'Email',
      displayValue: 'ahanvishwakarma9@gmail.com',
      url: 'ahanvishwakarma9@gmail.com',
      description: 'Direct inquiries, internships & collaborations',
      accent: 'cyan',
    },
  ],

  contact: {
    headline: "Let's Connect",
    message:
      "Have an interesting project or opportunity? Let's connect and build something innovative together.",
  },
};
