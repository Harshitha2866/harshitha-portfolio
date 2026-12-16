
import { motion } from "framer-motion";
import {
    FaGithub,
    FaExternalLinkAlt,
    FaCheckCircle,
} from "react-icons/fa";

import libraryBanner from "../assets/library-banner.png";
import tcpBanner from "../assets/tcp-banner.png";
import powerbiBanner from "../assets/powerbi-banner.png";
import qualityanalysisBanner from "../assets/quality-analyzer.png";

const projects = [
    {
        title: "Library Management System",
        category: "Full Stack Development",
        image: libraryBanner,
        description:
            "Developed a full-stack library application with JWT authentication and role-based access control for Admin and User roles. Designed and implemented REST APIs for book management and borrow/return operations. Integrated MySQL for persistent storage and real-time inventory tracking of available and borrowed books.",
        highlights: [
            "JWT Authentication",
            "Admin and User Roles",
            "Book Management REST APIs",
            "Borrow / Return Operations",
            "MySQL Persistent Storage",
            "Real-time Inventory Tracking",
        ],
        technologies: [
            "HTML5",
            "CSS3",
            "JavaScript",
            "Node.js",
            "Express.js",
            "MySQL",
            "REST APIs",
        ],
        github: "https://github.com/Harshitha2866/library-management-system-web",
        demo: "https://library-management-system-html.netlify.app/",
    },
    {
        title: "TCP File Transfer System",
        category: "Computer Networks",
        image: tcpBanner,
        description:
            "Developed a multi-client TCP file transfer system in C using Winsock, integrated with a Node.js/Express web dashboard. Implemented file upload, download, search and deletion through REST APIs.",
        highlights: [
            "Multi-client TCP File Transfer",
            "Winsock Socket Programming",
            "Node.js / Express Dashboard",
            "File Upload",
            "File Download",
            "File Search and Deletion",
        ],
        technologies: [
            "C",
            "Winsock",
            "TCP Socket Programming",
            "Node.js",
            "Express.js",
            "REST APIs",
        ],
        github: "https://github.com/Harshitha2866/tcp-file-transfer-system-c",
        demo: "https://tcp-file-transfer-system.onrender.com/",
    },
    {
        title: "Software Quality Analyzer",
        category: "Machine Learning",
        image: qualityanalysisBanner,
        description:
            "Developed a static-analysis pipeline using Python AST and Radon to extract software complexity and Halstead metrics for defect prediction. Trained a Random Forest model on NASA/PROMISE JM1 data, achieving 81.85% accuracy and 46.11% F1-score through 5-fold stratified cross-validation. Deployed the model as an interactive Streamlit application for real-time predictions.",
        highlights: [
            "Python AST Static Analysis",
            "Radon Complexity Metrics",
            "Halstead Metrics Extraction",
            "Random Forest Model",
            "81.85% Accuracy",
            "46.11% F1-score",
            "5-fold Stratified Cross-validation",
            "Streamlit Deployment",
        ],
        technologies: [
            "Python",
            "Scikit-learn",
            "Streamlit",
            "AST",
            "Radon",
        ],
        github: "https://github.com/Harshitha2866/Code-Defect-Prediction",
        demo: "https://code-defect-prediction-bz8gn66erbu7dumj6tzfhg.streamlit.app/",
    },
    {
        title: "Customer Segmentation Engine",
        category: "Data Analytics",
        image: powerbiBanner,
        description:
            "Developed a customer segmentation and analytics project using Power BI, DAX and Excel. Organized customer data and created interactive visualizations to support customer analysis and data-driven insights.",
        highlights: [
            "Customer Segmentation",
            "Power BI Dashboards",
            "DAX Calculations",
            "Excel Data Preparation",
            "Data Visualization",
            "Business Insights",
        ],
        technologies: [
            "Power BI",
            "DAX",
            "Microsoft Excel",
            "Data Analytics",
        ],
        github: "https://github.com/Harshitha2866/Customer-Segmentation-PowerBI",
        demo: null,
    },
];

function Projects() {
    return (
        <section
            id="projects"
            className="pt-24 pb-24 bg-[#E9E7E3] text-[#393936] px-6"
        >
            <div className="max-w-7xl mx-auto">

                {/* Section Heading */}

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <p className="text-[#8E7982] uppercase tracking-[4px] text-center text-sm font-medium">
                        Portfolio
                    </p>

                    <h2 className="text-4xl md:text-5xl font-bold text-center mt-4">
                        Featured
                        <span className="text-[#A18C94]"> Projects</span>
                    </h2>

                    <p className="text-[#706D68] text-center mt-6 max-w-3xl mx-auto leading-8">
                        Projects demonstrating my experience in backend
                        development, computer networks, machine learning,
                        and data analytics.
                    </p>
                </motion.div>

                {/* Project Cards */}

                <div className="mt-14 space-y-10">

                    {projects.map((project, index) => (
                        <motion.div
                            key={project.title}
                            initial={{ opacity: 0, y: 35 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            whileHover={{ y: -4 }}
                            className="grid lg:grid-cols-2 overflow-hidden rounded-2xl bg-[#F0EEEA] border border-[#D8D4CE] hover:border-[#A18C94]/60 hover:shadow-lg hover:shadow-[#393936]/5 transition-all duration-300"
                        >

                            {/* Project Image */}

                            <div className="bg-[#E2DFDA] flex justify-center items-center p-8 min-h-72">

                                {project.image ? (
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="w-full max-h-80 object-contain transition duration-500 hover:scale-105"
                                    />
                                ) : (
                                    <div className="w-full min-h-64 rounded-xl border border-[#D8D4CE] bg-[#E9E5E0] p-8 flex flex-col justify-center">

                                        <p className="text-[#8E7982] uppercase tracking-[3px] text-sm">
                                            Machine Learning
                                        </p>

                                        <h4 className="text-3xl md:text-4xl font-bold mt-4 text-[#393936]">
                                            Code Defect
                                        </h4>

                                        <h4 className="text-3xl md:text-4xl font-bold text-[#A18C94]">
                                            Risk Predictor
                                        </h4>

                                        <p className="text-[#706D68] mt-5">
                                            Python AST · Random Forest · NASA JM1
                                        </p>

                                    </div>
                                )}

                            </div>

                            {/* Project Details */}

                            <div className="p-8 md:p-10 flex flex-col justify-center">

                                <p className="text-[#8E7982] uppercase tracking-[2px] text-sm mb-3 font-medium">
                                    Project {index + 1} · {project.category}
                                </p>

                                <h3 className="text-2xl md:text-3xl font-bold mb-5 text-[#393936]">
                                    {project.title}
                                </h3>

                                <p className="text-[#706D68] leading-8">
                                    {project.description}
                                </p>

                                {/* Key Highlights */}

                                <div className="mt-8">

                                    <h4 className="text-[#8E7982] font-semibold text-lg">
                                        Key Highlights
                                    </h4>

                                    <div className="grid sm:grid-cols-2 gap-4 mt-5">

                                        {project.highlights.map((item) => (
                                            <div
                                                key={item}
                                                className="flex items-start gap-3"
                                            >
                                                <FaCheckCircle className="text-[#A18C94] shrink-0 mt-1" />

                                                <span className="text-[#625F59] text-sm">
                                                    {item}
                                                </span>
                                            </div>
                                        ))}

                                    </div>
                                </div>

                                {/* Technologies */}

                                <div className="flex flex-wrap gap-2 mt-8">

                                    {project.technologies.map((tech) => (
                                        <span
                                            key={tech}
                                            className="bg-[#E5E1DC] border border-[#D8D4CE] text-[#625F59] px-3 py-2 rounded-lg text-sm"
                                        >
                                            {tech}
                                        </span>
                                    ))}

                                </div>

                                {/* Project Links */}

                                <div className="flex gap-4 mt-8 flex-wrap">

                                    {project.github && (
                                        <a
                                            href={project.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center gap-2 bg-[#A18C94] text-white px-6 py-3 rounded-lg font-medium hover:bg-[#8E7982] transition duration-300"
                                        >
                                            <FaGithub />
                                            GitHub
                                        </a>
                                    )}

                                    {project.demo && (
                                        <a
                                            href={project.demo}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center gap-2 border border-[#A18C94] text-[#65545C] px-6 py-3 rounded-lg hover:bg-[#E5DFE0] transition duration-300"
                                        >
                                            <FaExternalLinkAlt />
                                            Live Demo
                                        </a>
                                    )}

                                </div>

                            </div>

                        </motion.div>
                    ))}

                </div>
            </div>
        </section>
    );
}

export default Projects;
