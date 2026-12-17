// Edit your skills, projects, certificates and internships here
const skills = [
  { group: 'Languages and concepts', items: ['Python', 'Java', 'JavaScript', 'SQL', 'OOPS', 'Data Structures', 'Algorithms'] },
  { group: 'Web development', items: ['HTML5', 'CSS3', 'Bootstrap', 'React.js', 'Node.js', 'Express.js', 'RESTful APIs'] },
  { group: 'Databases', items: ['MySQL', 'SQLite', 'MongoDB'] },
  { group: 'Tools and platforms', items: ['Linux', 'Power BI', 'VS Code', 'ChatGPT', 'Claude'] }
];
const projects = [
  { title: 'AI Health Symptoms Checker and Disease Predictor', date: 'Dec 2025 – May 2026',
    text: 'Predicts 41 health conditions from 132 symptoms using Decision Tree, Random Forest and Gradient Boosting models. Flask backend with authentication, admin dashboard and history, plus a Llama-3 assistant with safety checks. Published in IJITCE Vol. 14, Issue 2, 2026.',
    tech: ['Python', 'Flask', 'Scikit-learn', 'Hugging Face Llama-3', 'MySQL'],
    link: 'https://github.com/Syedkarimulla27/AI-Health-Symptoms-Checker-Disease-Predictor.git',
    paper: 'certs/paper.jpg' },
  { title: 'Farm Basket', date: 'Mar – Jun 2025',
    text: 'Farm-to-consumer e-commerce platform with product listings, authentication, carts, order management and seasonal crop recommendations.',
    tech: ['Node.js', 'Express.js', 'MongoDB', 'JavaScript', 'Bootstrap'],
    link: 'https://github.com/Syedkarimulla27/Frontend.git' }
];
const certs = [
  { title: 'Data Analytics Job Simulation', issuer: 'Deloitte (Forage)', date: 'Jul 2026', image: 'certs/deloitte.jpg' },
  { title: 'Introduction to Databases (SQL)', issuer: 'NxtWave (NASSCOM recognised)', date: 'May 2026', image: 'certs/sql.jpg' },
  { title: 'Build Your Own Dynamic Web Application', issuer: 'NxtWave (NASSCOM recognised)', date: 'Aug 2026', image: 'certs/javascript.jpg' }
];

const interns = [
  { role: 'Cloud Computing Intern (Azure / AWS)', org: 'ExcelR EdTech', date: 'May – Jul 2025', text: 'Worked with AWS EC2, S3, IAM and Microsoft Azure.', image: 'certs/excelr.jpg' },
  { role: 'Artificial Intelligence Intern', org: 'AIMER Society', date: 'May – Jul 2024', text: 'Built and evaluated machine learning models with Python, Pandas and Scikit-learn.', image: 'certs/aimer.jpg' }
];
