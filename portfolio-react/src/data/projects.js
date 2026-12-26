// link = main card link, repo/docs = extra links. Leave "" until you have a real URL.
const p = (title, category, description, highlights, tags, extra = {}) =>
  ({ title, category, description, highlights: highlights.split("|"), tags: tags.split(", "), ...extra });
const gh = "https://github.com/";

export default [
  p("AquaTrace", "Data visualization · Applied research", "A data-driven project investigating water risk across data centers using facility-level modelling, exploratory analysis and interactive Power BI visualisations.",
    "6,512 facility-year records, 1,200 facilities, 2019–2025, 43 columns|Risk classification and exploratory analysis|Interactive Power BI dashboard",
    "Python, Pandas, NumPy, Matplotlib, Power BI, DAX, Data Visualization",
    { featured: true, link: gh + "divyadharshini-1306/AQUATRACE", subtitle: "A Data-Driven Framework for Diagnosing and Prioritizing Data Center Water-Risk", note: "PES University · Mini Project · Team 5 · Visualization of Data, Understanding and Interpretation. Water figures are modelled operating estimates, not measured facility-level consumption." }),
  p("Daymark", "Full stack · Productivity", "A calm, minimal productivity application bringing goals, daily priorities, habits, reminders, routines and reflections into one workspace.",
    "Goals, milestones and daily priorities|Monthly habit and routine tracking|Calendar and recurring reminders|Daily reflection journal|Analytics and activity heatmap|Secure accounts with optional two-factor authentication",
    "React, Vite, Tailwind CSS, Recharts, FullCalendar, Node.js, Express, MongoDB, Redis, BullMQ",
    { featured: true, link: gh + "divyadharshini-1306/daymark" }),
  p("ShiftSafe AI", "Machine learning · IEEE research", "An occupational health intelligence system forecasting air quality and estimating cumulative pollution exposure for outdoor and industrial workers.",
    "Hybrid XGBoost and Bidirectional GRU ensemble|MET-based occupational exposure modelling|Transfer-learning experiments|Live air-quality ingestion|Personalised exposure scoring and shift scheduling",
    "Python, XGBoost, PyTorch, Pandas, Scikit-learn, FastAPI, SQLite, React, OpenWeather API",
    { featured: true, link: "https://shiftsafe-ai.netlify.app/", repo: gh + "divyadharshini-1306/ShiftSafeAI", docs: "https://shiftsafeai-developement.onrender.com/docs", note: "ML Lead · IEEE CS Bangalore Chapter Internship 2026" }),
  p("Legal Case Citation Evolution Analyzer", "Database systems · Full stack", "A database-driven application analysing how Indian legal precedents gain or lose influence over time through citation trends and temporal comparisons.",
    "Case and court management|Citation analysis over multiple time windows|Emerging and declining precedents|Role-based authentication and database-level validation|Advanced SQL and MongoDB aggregation",
    "Next.js, React, MySQL, MongoDB, JWT, JavaScript",
    { link: gh + "manasisabnis/dbms_project", note: "DBMS Experiential Learning · Level 3 · PES University" }),
  p("Neural Network From Scratch and in PyTorch", "Deep learning · Mathematical foundations", "A neural network in NumPy and PyTorch, built to understand forward propagation, backpropagation and gradient-based optimisation from first principles.",
    "Manual forward pass and chain-rule backpropagation|Gradient descent on XOR|NumPy versus PyTorch comparison|Decision-boundary visualisation|Vanishing-gradient investigation",
    "Python, NumPy, PyTorch, Matplotlib, Scikit-learn",
    { link: gh + "divyadharshini-1306/neural_network-from-scratch-and-pytorch" }),
  p("Machine Learning A-Z — Algorithm Notebook Collection", "Machine learning · Learning portfolio", "A growing collection of hands-on Google Colab notebooks implementing and experimenting with core machine-learning algorithms.",
    "Regression|Classification|Clustering|Association Rule Learning|Reinforcement Learning|Natural Language Processing|Deep Learning|Dimensionality Reduction|Model Selection and Boosting|Data Preprocessing",
    "Python, NumPy, Pandas, Scikit-learn, TensorFlow, PyTorch, XGBoost",
    { link: gh + "divyadharshini-1306/ML_Basic_Fundementals_Templates", status: "Ongoing" }),
  p("Skincare Product Analysis", "Data analytics · Power BI", "An upcoming Power BI analytics project exploring skincare product data, product characteristics and analytical patterns through interactive dashboards.",
    "", "Power BI, DAX, Data Cleaning, Data Visualization", { link: "", status: "In Progress" }),
];
