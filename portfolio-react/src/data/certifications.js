// Add url (credential link) and image (file in public/) when available.
const c = (title, issuer, date, skills, id = "", url = "", image = "") => ({ title, issuer, date, skills, id, url, image });
export default [
  c("AWS Certified Cloud Practitioner", "Amazon Web Services", "", "Core AWS cloud concepts, billing, and foundational services."),
  c("Mathematical Foundations of Machine Learning", "Udemy", "July 2026", "NumPy, TensorFlow, mathematical foundations of ML", "UC-23db3193-251e-46a5-9722-2c129488a0df"),
  c("GenAI Powered Data Analytics Job Simulation", "Forage", "July 2026", "Data Analysis, Generative AI", "teBqmXffwaJ4f7bRd"),
  c("Succeed in the Age of AI", "Udemy", "January 2026", "Prompt Engineering", "UC-f8a882e0-8e89-497d-b4e6-b7c667cb9f38"),
  c("System and Usable Security", "NPTEL", "April 2026", "Cybersecurity fundamentals, Linux Security"),
  c("Finlatics Data Science Experience Program", "Finlatics", "October 2025", "Data Science, Python, Pandas, Data Analysis", "DS-9175485e4d5ef339"),
  c("Artificial Intelligence: Concepts and Techniques", "NPTEL", "November 2025", "Artificial Intelligence"),
];
