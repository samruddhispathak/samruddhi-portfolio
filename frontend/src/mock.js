// Mock data for portfolio

export const portfolioData = {
  hero: {
    name: "Samruddhi Pathak",
    headline: "Business Analyst | Data & Workforce Analytics | Python · SQL · Power BI · Predictive Modelling",
    intro: "I turn complex data into decisions that move businesses forward. I combine strong technical depth with business acumen, translating raw data into dashboards, models, and insights stakeholders actually use."
  },
  
  experience: [
    {
      company: "Triton Process Automation Pvt. Ltd.",
      role: "Business & Data Analyst Intern",
      period: "May 2023 - July 2023",
      location: "Mumbai",
      responsibilities: [
        "Analysed end-to-end recruitment workflow to surface operational bottlenecks, findings directly improved scheduling efficiency.",
        "Managed structured database of 100–200+ candidate records in Quickchex HRIS, maintaining data integrity for downstream reporting.",
        "Designed Excel-based pipeline reports tracking hiring KPIs, stage conversion, time-to-hire, and candidate progress.",
        "Applied structured data scoring to support evidence-based recruitment decisions."
      ]
    }
  ],
  
  selectedWork: [
    {
      title: "Employee Attrition Prediction Model",
      description: "Built a machine learning model to predict employee attrition with 80% accuracy (ROC-AUC 0.80), processing 1,400+ employee records. Implemented full ML pipeline using Python and scikit-learn, enabling proactive retention strategies.",
      technologies: ["Python", "scikit-learn", "Logistic Regression", "Data Analysis"],
      impact: "ROC-AUC 0.80 on 1,400+ records"
    },
    {
      title: "HR Analytics Power BI Dashboards",
      description: "Designed and deployed interactive Power BI dashboards that transformed HR data into actionable retention and compensation insights. Enabled decision-makers to identify trends, patterns, and opportunities for workforce optimization.",
      technologies: ["Power BI", "DAX", "Data Visualization", "HRIS Integration"],
      impact: "Stakeholder-ready insights"
    },
    {
      title: "Multi-Phase SQL Workforce DEI Analysis",
      description: "Conducted comprehensive diversity, equity, and inclusion analysis across four progressive complexity levels. Delivered fully documented SQL queries and insights on GitHub, revealing workforce composition patterns and equity opportunities.",
      technologies: ["SQL", "Statistical Analysis", "Data Documentation"],
      impact: "4-phase complexity analysis"
    }
  ],
  
  about: {
    bio: "I've always been drawn to the stories hidden in data. What started as curiosity about patterns and trends evolved into a career focused on turning numbers into narratives that drive real business outcomes.\n\nI specialize in business and data analytics, with a particular focus on workforce intelligence and predictive modelling. Whether I'm building attrition models that achieve 80% accuracy or designing Power BI dashboards that executives actually want to use, my goal is the same: make complex data accessible and actionable.\n\nMy toolkit includes Python, SQL, Power BI, and the full scikit-learn ecosystem. I've worked with HRIS platforms like Quickchex and Workday, and I'm equally comfortable writing statistical analyses or presenting findings to non-technical stakeholders.\n\nCurrently, I'm pursuing my Master's in Business Analytics at Aston University, building on my foundation in Business Administration from Somaiya Vidyavihar University. I hold certifications from Google Data Analytics, Wharton People Analytics, and Microsoft Power BI.\n\nI'm open to Business Analyst and Data Analyst roles across the UK and GCC regions, where I can help organizations make smarter decisions through data."
  },
  
  skills: {
    technical: ["Python", "SQL", "Power BI", "Advanced Excel", "R", "Tableau", "SPSS"],
    analytics: ["Predictive Modelling", "Logistic Regression", "scikit-learn", "Statistical Analysis"],
    tools: ["Quickchex", "Workday", "HRIS Systems"]
  },
  
  education: [
    {
      degree: "Master of Science, Business Analytics",
      institution: "Aston University",
      period: "October 2025 - October 2026"
    },
    {
      degree: "Bachelor's Degree, Business Administration and Management",
      institution: "Somaiya Vidyavihar University",
      period: "August 2022 - April 2025"
    }
  ],
  
  certifications: [
    "Google Data Analytics",
    "Wharton People Analytics",
    "Microsoft Power BI",
    "Data Analytics Job Simulation",
    "EY Technology Risk Virtual Job Simulation",
    "GE Aerospace Exploring HR Job Simulation"
  ],
  
  contact: {
    email: "samruddhispathak@gmail.com",
    linkedin: "www.linkedin.com/in/samruddhi-pathak-0412s",
    portfolio: "samruddhispathak.github.io/Portfolio/",
    location: "Birmingham, England, United Kingdom"
  }
};

// Mock function to simulate form submission
export const submitContactForm = async (formData) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('Mock form submission:', formData);
      resolve({ success: true, message: 'Message sent successfully!' });
    }, 1000);
  });
};

