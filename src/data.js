export const profile = {
  name: 'Mekuanint Maru Bitew',
  shortName: 'Mekuanint',
  role: 'Software Engineering Student',
  email: 'mekuanintmarubitew@gmail.com',
  phone: '+251 924 503 502',
  github: 'https://github.com/makmarb12',
  linkedin: 'https://www.linkedin.com/in/mekuanint-maru-bitew-059532452/',
};

export const skills = [
  { title: 'Programming', items: ['Python', 'Java', 'JavaScript', 'PHP'] },
  { title: 'Web Development', items: ['React', 'HTML', 'CSS'] },
  { title: 'Mobile & Database', items: ['Android', 'SQLite', 'MySQL'] },
  { title: 'AI & Data', items: ['Artificial Intelligence', 'Machine Learning', 'Data Preprocessing', 'Jupyter Notebook'] },
  { title: 'Backend Development', items: ['REST APIs', 'FastAPI', 'Node.js', 'Express'] },
  { title: 'Professional Skills', items: ['Problem Solving', 'Team Collaboration', 'Continuous Learning'] },
];

export const projects = [
  {
    id: 1, name: 'Ethiopian Medical AI', icon: '🩺', type: 'Artificial Intelligence',
    description: 'An artificial intelligence project developed with a Python backend and a React frontend. The project explores applying AI to a medical context.',
    technologies: ['Python', 'FastAPI', 'React'],
    github :'https://github.com/makmarb12/Ethiopian-Medical-AI',
  },  
  {
    id: 2, name: 'House Rental Application', icon: '🏠', type: 'Android Application',
    description: 'An Android mobile application project built using Java and SQLite.',
    technologies: ['Android', 'Java', 'SQLite'],
    note: 'Project details available on request.',
  },
  {
    id: 3, name: 'RoboTech AI — Robotics Platform', icon: '🤖', type: 'Web Application',
    description: 'A PHP and MySQL web application with account registration and login, a robotics product catalogue, user portfolio records, deposit and withdrawal requests, administrator review, task and reward pages, referral teams, and profile settings.',
    technologies: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/makmarb12/robotics',
  },
  {
    id: 4, name: 'EcoScan AI', icon: '🌱', type: 'Artificial Intelligence',
    description: 'An AI-focused application project using Python, FastAPI, Node.js, Express, SQLite, and Hugging Face Transformers.',
    technologies: ['Python', 'FastAPI', 'Node.js', 'Express', 'SQLite', 'Hugging Face'],
    github: 'https://github.com/makmarb12/ecoscan-ai',
  },
  {
    id: 5, name: 'Smart Personal Finance Dashboard', icon: '💹', type: 'Desktop Application',
    description: 'A Java desktop application project built with JavaFX and connected to a MySQL database through JDBC.',
    technologies: ['JavaFX', 'MySQL', 'JDBC'],
    github: 'https://github.com/makmarb12/advanced-FinanceAp',
  },
  {
    id: 6, name: 'Titanic Survival Prediction', icon: '🚢', type: 'Machine Learning',
    description: 'A group machine-learning project. My contribution included data preprocessing, frontend development, and backend development.',
    technologies: ['Python', 'Jupyter Notebook', 'Data Preprocessing', 'Frontend', 'Backend'],
    note: 'Repository link can be added when available.',
  },
  {
    id: 7, name: 'ShopLink – E-commerce Marketplace', icon: '🛍️', type: 'E-commerce / Web Application',
    description: 'A marketplace designed to connect buyers and sellers, with product browsing, shopping cart management, and purchasing.',
    technologies: ['React', 'TypeScript', 'Laravel', 'PHP', 'MySQL'],
    thumbnail: '/shoplink-thumbnail.svg',
    github: 'https://github.com/makmarb12/E-commerce-System',
  },
  {
    id: 8, name: 'Auction Management System', icon: '🔨', type: 'Auction / Web Application',
    description: 'A web-based auction platform for bidder and seller accounts, auction listings, bidding, and administrator review and approval.',
    technologies: ['React', 'Node.js', 'Express.js', 'MySQL', 'Socket.IO'],
    thumbnail: '/auction-management.png',
    github: 'https://github.com/makmarb12/Auction_Management_System',
  },
  {
    id: 9, name: 'Typica Coffee', icon: '☕', type: 'Coffee Preorder / Web Application',
    description: 'A PHP and MySQL web application for browsing Ethiopian coffee products and placing preorders. It includes account registration, balance-based preorders, deposit requests with receipt uploads, withdrawals, and transaction history. Any estimated yield is market-dependent and not guaranteed.',
    technologies: ['PHP', 'MySQL', 'HTML', 'CSS'],
    thumbnail: '/typica-coffee-thumbnail.svg',
    github: 'https://github.com/makmarb12/Typica-Coffee',
  },
];
