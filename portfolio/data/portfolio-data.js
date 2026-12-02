/**
 * Canonical portfolio content.
 * Feedback stays empty until real testimonials exist.
 * Do not add placeholder reviews, scores, dates, or credentials.
 */
var PORTFOLIO = {
  person: {
    name: "Rahma",
    fullName: "Rahma AbdElalim",
    title: "Data Engineer & DevOps Engineer",
    email: "rahmaalimoo@gmail.com",
    linkedin: "https://www.linkedin.com/in/rahma-abdelalim/",
    github: "https://github.com/rahma893",
    cv: "assets/Rahma-CV.pdf",
    tagline: "Designing data pipelines, automating workflows, and building reliable engineering systems."
  },
  education: {
    institution: "Mansoura University",
    degree: "Bachelor's Degree in Computer and Information Sciences",
    status: "Fourth Year",
    grade: "Excellent"
  },
  experience: {
    program: "DEPI Data Engineering Training Program",
    organization: "Digital Egypt Pioneers Initiative (DEPI)",
    status: "Completed",
    duration: "June 2025 – December 2025",
    kind: "Completed training program",
    summary: "Intensive hands-on training covering Python, SQL, ETL workflows, data warehousing, Apache Airflow, Apache Spark, Kafka, and containerized data engineering."
  },
  skills: [
    {
      id: "programming",
      title: "Programming & Data",
      icon: "code",
      subtitle: "Core languages & analytical libraries",
      items: ["Python", "SQL", "Pandas", "PySpark"]
    },
    {
      id: "data-engineering",
      title: "Data Engineering",
      icon: "pipeline",
      subtitle: "Streaming, orchestration & integration",
      items: ["ETL Processes", "Data Warehousing", "Apache Airflow", "Apache Kafka", "SSIS"]
    },
    {
      id: "devops",
      title: "DevOps & Tools",
      icon: "terminal",
      subtitle: "Containers, environments & version control",
      items: ["Linux", "Docker", "Git", "GitHub"]
    },
    {
      id: "databases",
      title: "Databases",
      icon: "database",
      subtitle: "Relational storage & analytical querying",
      items: ["SQL Server", "PostgreSQL"]
    }
  ],
  projects: [
    {
      id: "flight-radar-2024",
      featured: true,
      title: "Flight Radar 2024",
      subtitle: "Real-Time Flight Tracking Data Pipeline",
      categories: ["data-engineering", "devops"],
      categoryNote: "Also listed under DevOps because the full streaming stack is orchestrated with Docker Compose.",
      github: "https://github.com/rahma893/Flight_Project_Task",
      visual: "pipeline",
      description: "An end-to-end real-time flight tracking data pipeline that simulates flight events, processes streaming data, and displays flight information through an interactive dashboard.",
      overview: "An end-to-end real-time flight tracking data pipeline that simulates flight events, processes streaming data with Spark Structured Streaming, persists records in PostgreSQL, and surfaces live telemetry through an interactive Streamlit dashboard.",
      workflowTitle: "Pipeline Architecture",
      workflow: [
        "Python Faker generates synthetic flight telemetry events.",
        "Apache Kafka streams real-time flight events through a dedicated topic.",
        "Apache Spark Structured Streaming consumes and processes incoming messages.",
        "PostgreSQL stores structured, processed flight records.",
        "Streamlit displays interactive flight information and visualizations.",
        "Docker Compose orchestrates the entire multi-service environment."
      ],
      technologies: ["Python", "Apache Kafka", "Apache Spark", "PostgreSQL", "Streamlit", "Docker Compose"]
    },
    {
      id: "airflow-workflow",
      featured: false,
      title: "Apache Airflow Workflow",
      subtitle: "DAG Orchestration & Task Scheduling",
      categories: ["data-engineering"],
      github: "https://github.com/rahma893/Airflow_Task",
      visual: "dag",
      honestLabel: "Practical learning project — not a production system.",
      description: "A practical learning project implementing an Apache Airflow DAG to demonstrate workflow orchestration, task scheduling, and explicit task dependencies.",
      overview: "A hands-on training task building a multi-step DAG in Apache Airflow to practice operator configuration, scheduling, and chained execution dependencies.",
      workflowTitle: "DAG Task Flow",
      workflow: [
        "Print the current date using BashOperator.",
        "Display a welcome message using PythonOperator.",
        "Generate a random number and persist it to a text file using PythonOperator."
      ],
      technologies: ["Apache Airflow", "Python", "Bash"]
    },
    {
      id: "pyspark-processing",
      featured: false,
      title: "PySpark Data Processing",
      subtitle: "Distributed RDD & DataFrame Operations",
      categories: ["data-engineering"],
      github: "https://github.com/rahma893/pyspark_Task",
      visual: "spark",
      honestLabel: "Practical learning project.",
      description: "A hands-on PySpark practice notebook exploring distributed data processing, transformations, and aggregations using RDDs and DataFrames.",
      overview: "A practical PySpark notebook focused on distributed computation fundamentals across low-level RDD transformations and structured DataFrame operations.",
      topicsTitle: "Topics covered",
      topics: [
        "SparkSession and SparkContext initialization.",
        "RDD creation, transformations, and actions.",
        "Map, Filter, and FlatMap pipelines.",
        "Word Count, reduceByKey, and groupByKey aggregations.",
        "DataFrame creation, schema definition, and CSV loading.",
        "Column selection, filtering, grouping, aggregation, and missing-value handling."
      ],
      technologies: ["Python", "Apache Spark", "PySpark", "RDDs", "DataFrames"]
    },
    {
      id: "telecom-etl",
      featured: false,
      title: "Telecom ETL Project",
      subtitle: "Data Integration with SSIS & SQL Server",
      categories: ["data-engineering"],
      github: "https://github.com/rahma893/ETL_SSIS_Telecom",
      visual: "etl",
      description: "An ETL data integration project built with SQL Server Integration Services (SSIS) and SQL Server to extract, transform, and load telecom data.",
      overview: "Telecom ETL data integration workflow implemented with SSIS and SQL Server.",
      note: "Detailed implementation documentation (specific source schemas, transformation steps, destination tables, and results) has not been published here yet.",
      technologies: ["SSIS", "SQL Server"]
    }
  ],
  projectFilters: [
    { id: "all", label: "All Projects" },
    { id: "data-engineering", label: "Data Engineering" },
    { id: "devops", label: "DevOps" }
  ],
  certificates: [
    {
      id: "deep-learning",
      title: "Fundamentals of Deep Learning",
      issuer: "DataCamp",
      category: "AI & Deep Learning"
    },
    {
      id: "sql-associate",
      title: "Associate Data Engineer in SQL",
      issuer: "DataCamp",
      category: "SQL & Data Engineering"
    },
    {
      id: "python-de",
      title: "Data Engineer in Python",
      issuer: "DataCamp",
      category: "Python & Pipelines"
    }
  ],
  services: [
    {
      id: "cleaning",
      icon: "table",
      title: "Data Cleaning & Preparation",
      description: "Structuring, validating, and cleaning raw datasets using Python and Pandas so data is consistent and ready for analysis or downstream pipelines.",
      technologies: ["Python", "Pandas"],
      subject: "Data Cleaning & Preparation"
    },
    {
      id: "sql",
      icon: "database",
      title: "SQL Database Queries",
      description: "Writing clear, reliable SQL queries for data retrieval, filtering, joins, and analytical reporting across SQL Server and PostgreSQL.",
      technologies: ["SQL", "SQL Server", "PostgreSQL"],
      subject: "SQL Database Queries"
    },
    {
      id: "etl",
      icon: "pipeline",
      title: "ETL Workflow Development",
      description: "Building foundational ETL pipelines and organized data integration workflows using Python and SSIS to move and transform data cleanly.",
      technologies: ["Python", "SSIS", "SQL Server"],
      subject: "ETL Workflow Development"
    }
  ],
  roadmap: [
    {
      id: "current",
      title: "Current Focus",
      badge: "Now",
      items: [
        {
          title: "Strengthening Data Engineering fundamentals",
          status: "In Progress",
          detail: "Building on fourth-year Computer and Information Sciences coursework at Mansoura University and completed DEPI training."
        },
        {
          title: "Deepening processing & orchestration practice",
          status: "In Progress",
          detail: "Hands-on practice with Python, SQL, PySpark, Apache Kafka, and Apache Airflow."
        }
      ]
    },
    {
      id: "next",
      title: "Next Goals",
      badge: "Next",
      items: [
        {
          title: "More end-to-end pipeline projects",
          status: "Planned",
          detail: "Expanding beyond current academic and training projects with fuller documentation and testing."
        },
        {
          title: "Advancing Spark, Kafka & DevOps/Cloud skills",
          status: "Planned",
          detail: "Building deeper streaming proficiency alongside Docker, Linux, CI/CD, and cloud fundamentals."
        }
      ]
    },
    {
      id: "long-term",
      title: "Long-Term Goals",
      badge: "Horizon",
      items: [
        {
          title: "Scalable, reliable data platforms",
          status: "Planned",
          detail: "Architecting resilient, maintainable data systems built for high data quality."
        },
        {
          title: "Production Data & DevOps Engineering",
          status: "Planned",
          detail: "Transitioning practical academic and training experience into production-grade engineering environments."
        }
      ]
    }
  ],
  feedback: {
    items: []
  },
  nav: [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "education", label: "Education" },
    { id: "experience", label: "Training" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "certificates", label: "Certificates" },
    { id: "services", label: "Services" },
    { id: "planning", label: "Planning" },
    { id: "contact", label: "Contact" }
  ]
};

function escapeHtml(value) {
  return String(value == null ? "" : value).replace(/[&<>"']/g, function (character) {
    return {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[character];
  });
}

function icon(name) {
  if (name === "github") {
    return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 2C6.48 2 2 6.58 2 12.26c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-.87-.01-1.71-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.36 1.12 2.94.86.09-.67.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.35 9.35 0 0 1 12 6.84c.85 0 1.71.12 2.51.34 1.9-1.32 2.74-1.05 2.74-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.81 0 .27.18.59.69.49A10.04 10.04 0 0 0 22 12.26C22 6.58 17.52 2 12 2z"/></svg>';
  }
  if (name === "linkedin") {
    return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M4.98 3.5C4.98 4.88 3.88 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8.5h4V24h-4V8.5zM8.5 8.5h3.8v2.1h.05c.53-1 1.82-2.1 3.75-2.1 4.01 0 4.75 2.64 4.75 6.07V24h-4v-7.7c0-1.84-.03-4.2-2.56-4.2-2.56 0-2.95 2-2.95 4.06V24h-4V8.5z"/></svg>';
  }
  if (name === "datacamp") {
    return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><path d="M5 4.5v15l7.5-4.3v-6.4L5 4.5z" fill="currentColor" opacity="0.22"/><path d="M5 4.5v15l7.5-4.3v-6.4L5 4.5zm7.5 4.3L19 5v14l-6.5-3.8" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/></svg>';
  }

  var paths = {
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    download: '<path d="M12 4v10"/><path d="m8 10 4 4 4-4"/><path d="M5 19h14"/>',
    external: '<path d="M14 5h5v5"/><path d="M19 5 10 14"/><path d="M17 13.5V19a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h5.5"/>',
    arrowRight: '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    check: '<path d="M5 13l4 4L19 7"/>',
    chevron: '<path d="m6 9 6 6 6-6"/>',
    code: '<polyline points="8 8 4 12 8 16"/><polyline points="16 8 20 12 16 16"/><line x1="13" y1="6" x2="11" y2="18"/>',
    pipeline: '<circle cx="5" cy="12" r="2"/><circle cx="19" cy="7" r="2"/><circle cx="19" cy="17" r="2"/><path d="M7 12h6l4-5"/><path d="M13 12l4 5"/>',
    terminal: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m7 9 3 3-3 3"/><path d="M12 15h5"/>',
    database: '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6"/><path d="M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3"/>',
    cloud: '<path d="M7 18h10a4 4 0 0 0 .4-8 6 6 0 0 0-11.5-1.6A3.5 3.5 0 0 0 7 18z"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 3v2.2M12 18.8V21M3 12h2.2M18.8 12H21M5.6 5.6l1.6 1.6M16.8 16.8l1.6 1.6M18.4 5.6l-1.6 1.6M7.2 16.8l-1.6 1.6"/>',
    table: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M3 14h18M9 9v11"/>',
    certificate: '<rect x="4" y="3" width="16" height="14" rx="2"/><path d="M8 8h8M8 12h5"/><path d="m14 15 1.5 5.5 2-1.5 2 1.5L18 15"/>',
    graduation: '<path d="m2 10 10-5 10 5-10 5-10-5z"/><path d="M6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5"/><path d="M22 10v6"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    clock: '<circle cx="12" cy="12" r="8"/><path d="M12 8v5l3 2"/>',
    target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><path d="M12 12h.01"/>',
    layers: '<path d="m12 3 9 5-9 5L3 8l9-5z"/><path d="m3 12 9 5 9-5"/><path d="m3 16 9 5 9-5"/>',
    box: '<path d="M3 8l9-4 9 4-9 4-9-4z"/><path d="M3 8v8l9 4 9-4V8"/><path d="M12 12v8"/>'
  };

  var body = paths[name] || paths.code;
  return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">' + body + "</svg>";
}

/**
 * Recognizable technology icons for the redesigned Skills section.
 * Rendered as crisp inline SVGs that adapt seamlessly to dark and light themes.
 */
function techIcon(name) {
  var icons = {
    "Python": '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="#3776AB" d="M11.9 2C7.8 2 8.1 3.8 8.1 3.8v1.9h4v.6H6.5S4 6 4 10.1s2.2 3.9 2.2 3.9h1.3v-2s-.1-2.2 2.2-2.2h3.8s2.1 0 2.1-2V4.1S16 2 11.9 2zm-2.1 1.2a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5z"/><path fill="#FFD43B" d="M12.1 22c4.1 0 3.8-1.8 3.8-1.8v-1.9h-4v-.6h5.6s2.5.3 2.5-3.8-2.2-3.9-2.2-3.9h-1.3v2s.1 2.2-2.2 2.2h-3.8s-2.1 0-2.1 2v3.7S8 22 12.1 22zm2.1-1.2a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5z"/></svg>',
    "SQL": '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><ellipse cx="12" cy="5.5" rx="7.5" ry="3" fill="rgba(53,200,220,0.18)" stroke="#48D6E8" stroke-width="1.7"/><path d="M4.5 5.5v13c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-13" stroke="#48D6E8" stroke-width="1.7"/><path d="M4.5 10c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3" stroke="#35C8DC" stroke-width="1.4" opacity="0.8"/><text x="12" y="18.2" text-anchor="middle" fill="#7BE9F7" font-size="6.2" font-weight="700" font-family="monospace">SQL</text></svg>',
    "Pandas": '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="6" y="3" width="2.6" height="6.5" rx="1" fill="#48D6E8"/><rect x="6" y="11" width="2.6" height="3.2" rx="1" fill="#FFCA28"/><rect x="6" y="15.8" width="2.6" height="5.2" rx="1" fill="#48D6E8"/><rect x="10.7" y="6" width="2.6" height="15" rx="1" fill="#E70488"/><rect x="15.4" y="3" width="2.6" height="15" rx="1" fill="#48D6E8"/><rect x="15.4" y="19.3" width="2.6" height="2.2" rx="1" fill="#FFCA28"/></svg>',
    "PySpark": '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><path d="M12 2.5 14.3 9l6.7.3-5.3 4.1 1.9 6.5L12 16l-5.6 3.9 1.9-6.5L3 9.3 9.7 9 12 2.5z" fill="rgba(226,90,28,0.22)" stroke="#F47C3C" stroke-width="1.65" stroke-linejoin="round"/><circle cx="12" cy="12" r="2.2" fill="#48D6E8"/></svg>',
    "ETL Processes": '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="7" width="5.5" height="10" rx="1.5" stroke="#48D6E8" fill="rgba(53,200,220,0.14)"/><path d="M8 12h3.5m0 0-1.5-1.5M11.5 12 10 13.5" stroke="#7BE9F7"/><circle cx="14.5" cy="12" r="2.5" stroke="#35C8DC"/><path d="M17 12h2.5" stroke="#7BE9F7"/><path d="M19.5 7.5v9c0 .8 1 .8 2 0v-9c0-.8-2-.8-2 0z" stroke="#48D6E8"/></svg>',
    "Data Warehousing": '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="#48D6E8" stroke-width="1.65" stroke-linejoin="round"><path d="M3 9.5 12 4l9 5.5v10.5H3V9.5z" fill="rgba(53,200,220,0.12)"/><rect x="7" y="12" width="10" height="3" rx="0.8" stroke="#7BE9F7"/><rect x="7" y="16.2" width="10" height="3" rx="0.8" stroke="#35C8DC"/></svg>',
    "Apache Airflow": '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 12 5 5c3.5-1.4 7 .8 7 7z" fill="#00C7D4"/><path d="M12 12l7-7c1.4 3.5-.8 7-7 7z" fill="#017CEE"/><path d="M12 12l7 7c-3.5 1.4-7-.8-7-7z" fill="#00AD46"/><path d="M12 12l-7 7c-1.4-3.5.8-7 7-7z" fill="#E43921"/><circle cx="12" cy="12" r="2" fill="#F1F5F9"/></svg>',
    "Apache Kafka": '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="#48D6E8" stroke-width="1.7"><circle cx="11" cy="12" r="2.6" fill="rgba(72,214,232,0.22)"/><circle cx="11" cy="4.8" r="2"/><circle cx="11" cy="19.2" r="2"/><circle cx="17.8" cy="8.2" r="2"/><circle cx="17.8" cy="15.8" r="2"/><path d="M11 6.8v2.6M11 14.6v2.6M13.2 10.7l2.8-1.6M13.2 13.3l2.8 1.6"/></svg>',
    "SSIS": '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke-width="1.65" stroke-linecap="round"><rect x="3" y="4" width="7" height="6" rx="1.4" stroke="#48D6E8" fill="rgba(53,200,220,0.14)"/><rect x="14" y="4" width="7" height="6" rx="1.4" stroke="#35C8DC"/><rect x="8.5" y="14" width="7" height="6" rx="1.4" stroke="#7BE9F7" fill="rgba(53,200,220,0.14)"/><path d="M10 7h4M17.5 10v2.2a1.8 1.8 0 0 1-1.8 1.8H12M6.5 10v2.2A1.8 1.8 0 0 0 8.3 14H12" stroke="#48D6E8"/></svg>',
    "Linux": '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><path d="M12 3.2c-2.5 0-4.2 2-4.2 4.9 0 1.4.4 2.4-.5 3.6-1.2 1.6-2 3.4-1.5 5.4.5 1.8 2.4 3 6.2 3s5.7-1.2 6.2-3c.5-2-.3-3.8-1.5-5.4-.9-1.2-.5-2.2-.5-3.6 0-2.9-1.7-4.9-4.2-4.9z" fill="rgba(255,212,59,0.14)" stroke="#F5C451" stroke-width="1.6"/><circle cx="10.4" cy="7.5" r="0.9" fill="#F1F5F9"/><circle cx="13.6" cy="7.5" r="0.9" fill="#F1F5F9"/><path d="M10.4 9.7c.9.7 2.3.7 3.2 0" stroke="#F5C451" stroke-width="1.4" stroke-linecap="round"/><path d="M8.5 19.6c-1.2.4-2.3.3-2.5-.4M15.5 19.6c1.2.4 2.3.3 2.5-.4" stroke="#F5C451" stroke-width="1.5" stroke-linecap="round"/></svg>',
    "Docker": '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><path d="M2.5 13.5h15.2c1.1 0 2.1-.4 2.8-1.1.7-.7.9-1.7.7-2.6-.9.2-1.8.6-2.4 1.3-.3-.9-1-1.6-1.9-2-.4.9-.5 1.9-.2 2.8H2.5c-.2 3.4 2 6.6 6.2 6.6 4.7 0 8.2-2.6 9.6-5.8" stroke="#2496ED" stroke-width="1.65" stroke-linejoin="round" fill="rgba(36,150,237,0.16)"/><rect x="5" y="9.2" width="2.4" height="2.2" rx="0.4" fill="#38BDF8"/><rect x="8.2" y="9.2" width="2.4" height="2.2" rx="0.4" fill="#38BDF8"/><rect x="11.4" y="9.2" width="2.4" height="2.2" rx="0.4" fill="#38BDF8"/><rect x="8.2" y="6.2" width="2.4" height="2.2" rx="0.4" fill="#2496ED"/><rect x="11.4" y="6.2" width="2.4" height="2.2" rx="0.4" fill="#2496ED"/></svg>',
    "Git": '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><rect x="4.5" y="4.5" width="15" height="15" rx="3" transform="rotate(45 12 12)" fill="rgba(240,80,50,0.18)" stroke="#F05032" stroke-width="1.65"/><circle cx="12" cy="8.5" r="1.4" fill="#F05032"/><circle cx="12" cy="15.5" r="1.4" fill="#F05032"/><circle cx="15.6" cy="12" r="1.4" fill="#F05032"/><path d="M12 9.9v4.2M12.9 9.5l1.8 1.8" stroke="#F05032" stroke-width="1.6"/></svg>',
    "GitHub": '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 2C6.48 2 2 6.58 2 12.26c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-.87-.01-1.71-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.36 1.12 2.94.86.09-.67.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.35 9.35 0 0 1 12 6.84c.85 0 1.71.12 2.51.34 1.9-1.32 2.74-1.05 2.74-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.81 0 .27.18.59.69.49A10.04 10.04 0 0 0 22 12.26C22 6.58 17.52 2 12 2z"/></svg>',
    "SQL Server": '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><ellipse cx="12" cy="5.8" rx="7" ry="2.8" fill="rgba(232,76,61,0.18)" stroke="#EF5350" stroke-width="1.65"/><path d="M5 5.8v12.4c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8V5.8" stroke="#EF5350" stroke-width="1.65"/><path d="M5 10.2c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8M5 14.4c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8" stroke="#EF5350" stroke-width="1.35" opacity="0.75"/></svg>',
    "PostgreSQL": '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"><path d="M6.8 11.2c-1.8 0-3.3-1.4-3.3-3.4 0-2.4 2-4.3 4.8-4.3 1.5 0 2.8.5 3.7 1.3.9-.8 2.2-1.3 3.7-1.3 2.8 0 4.8 1.9 4.8 4.3 0 2-1.2 3.3-2.5 3.8v4.2c0 2.6-1.8 4.4-4 4.4-1.6 0-2.6-.9-2.8-2.2-.2-.9-.1-2-.1-3.1h-2.5c-1.3 0-2.3-1-2.3-2.3v-1.4h.5z" fill="rgba(51,103,145,0.28)" stroke="#58A6FF" stroke-width="1.65" stroke-linejoin="round"/><circle cx="9.6" cy="8.4" r="0.9" fill="#7BE9F7"/><circle cx="14.4" cy="8.4" r="0.9" fill="#7BE9F7"/></svg>'
  };

  return icons[name] || icon("code");
}

function categoryLabel(id) {
  if (id === "devops") return "DevOps";
  if (id === "data-engineering") return "Data Engineering";
  return id;
}
