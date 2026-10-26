
import { motion } from "framer-motion";
import {
    FaGithub,
    FaExternalLinkAlt,
    FaCheckCircle,
} from "react-icons/fa";

import libraryBanner from "../assets/library-banner.png";
import tcpBanner from "../assets/tcp-banner.png";
import powerbiBanner from "../assets/powerbi-banner.png";

const projects = [
    {
        title: "Code Defect Risk Predictor",
        image: null,
        description:
            "Built a static-analysis pipeline that extracts software complexity and Halstead metrics from Python source code and uses a Random Forest trained on NASA/PROMISE JM1 defect data to predict defect risk.",
        highlights: [
            "Static Code Analysis",
            "AST & Radon Metrics",
            "Random Forest Model",
            "81.85% Accuracy",
            "46.11% F1 Score",
            "5-Fold Stratified Cross-Validation",
            "Streamlit Web App",
        ],
        technologies: [
            "Python",
            "Pandas",
            "Scikit-learn",
            "Streamlit",
            "AST",
            "Radon",
        ],
        github: "#",
        demo: "#",
    },
    {
        title: "Library Management System",
        image: libraryBanner,
        description:
            "Built a full-stack library system with JWT authentication and role-based access control for Admin and User roles, protected REST APIs for book CRUD and borrow/return workflows, and real-time inventory tracking in MySQL.",
        highlights: [
            "Book Search & Filtering",
            "CRUD Operations",
            "Borrow / Return Workflows",
            "RESTful APIs",
            "Backend Deployed on Render",
        ],
        technologies: [
            "HTML5",
            "CSS3",
            "JavaScript",
            "Node.js",
            "Express.js",
            "MySQL",
            "REST API",
        ],
        github:
            "https://github.com/Harshitha2866/library-management-system-web",
        demo: "https://library-management-system-html.netlify.app/",
    },
    {
        title: "TCP File Transfer System",
        image: tcpBanner,
        description:
            "Developed a multi-client TCP file transfer system in C using Winsock, with a Node.js/Express web dashboard for browser-based file management. Implemented upload, download, search, and delete operations through REST APIs.",
        highlights: [
            "Multi-client TCP File Transfer",
            "Winsock Socket Programming",
            "Browser-based File Management",
            "Upload & Download",
            "Search & Delete via REST APIs",
        ],
        technologies: [
            "C",
            "Winsock",
            "TCP Socket Programming",
            "Node.js",
            "Express.js",
            "REST API",
        ],
        github:
            "https://github.com/Harshitha2866/tcp-file-transfer-system-c",
        demo: "https://tcp-file-transfer-system.onrender.com/",
    },
    {
        title: "Customer Segmentation Engine",
        image: powerbiBanner,
        description:
            "Built a Power BI dashboard analyzing customer purchasing behavior using RFM-based segmentation, DAX measures, Power Query transformations, and interactive visualizations to identify business insights.",
        highlights: [
            "RFM Segmentation",
            "6+ DAX Measures",
            "4 KPI Cards",
            "5+ Interactive Visuals",
            "Power Query Transformations",
        ],
        technologies: [
            "Power BI",
            "DAX",
            "Power Query",
            "Excel",
        ],
        github:
            "https://github.com/Harshitha2866/Customer-Segmentation-PowerBI",
    },
];

function Projects() {
    return (
        <section
            id="projects"
            className="py-28 bg-[#0f172a] text-white"
        >
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <p className="text-cyan-400 uppercase tracking-[5px] text-center">
                        Portfolio
                    </p>

                    <h2 className="text-5xl md:text-6xl font-bold text-center mt-4">
                        Featured
                        <span className="text-cyan-400">
                            {" "}Projects
                        </span>
                    </h2>

                    <p className="text-gray-400 text-center mt-6 max-w-3xl mx-auto leading-8">
                        A collection of projects demonstrating my experience
                        in machine learning, full-stack development, networking,
                        and data analytics through practical applications.
                    </p>
                </motion.div>

                <div className="mt-20 space-y-14">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 60 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            whileHover={{
                                y: -8,
                                scale: 1.01,
                            }}
                            className="grid lg:grid-cols-2 overflow-hidden rounded-3xl bg-slate-900 border border-slate-800 hover:border-cyan-500/40 hover:shadow-cyan-500/20 hover:shadow-2xl transition-all duration-500"
                        >
                            {/* Project Banner */}

                            <div className="bg-[#111827] flex justify-center items-center p-8">
                                {project.image ? (
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="w-full max-h-80 object-contain transition duration-500 hover:scale-105"
                                    />
                                ) : (
                                    <div className="w-full min-h-64 rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-slate-900 via-indigo-950 to-cyan-950 p-8 flex flex-col justify-center">
                                        <p className="text-cyan-400 uppercase tracking-[4px] text-sm">
                                            Machine Learning
                                        </p>
                                        <h4 className="text-3xl md:text-4xl font-bold mt-4">
                                            Code Defect
                                        </h4>
                                        <h4 className="text-3xl md:text-4xl font-bold text-cyan-400">
                                            Risk Predictor
                                        </h4>
                                        <p className="text-gray-300 mt-5">
                                            Static analysis · Random Forest · NASA JM1
                                        </p>
                                    </div>
                                )}
                            </div>

                            {/* Project Details */}

                            <div className="p-10 flex flex-col justify-center">
                                <p className="text-cyan-400 uppercase tracking-[3px] text-sm mb-2">
                                    Project {index + 1}
                                </p>

                                <h3 className="text-3xl font-bold mb-5">
                                    {project.title}
                                </h3>

                                <div className="flex flex-wrap gap-4 text-sm text-gray-400 mb-5">
                                    <span>Portfolio Project</span>
                                    <span>•</span>
                                    <span>
                                        {project.technologies.length} Technologies
                                    </span>
                                    <span>•</span>
                                    <span>
                                        {project.highlights.length} Features
                                    </span>
                                </div>

                                <p className="text-gray-400 leading-8">
                                    {project.description}
                                </p>

                                {/* Key Highlights */}

                                <div className="mt-8">
                                    <h4 className="text-cyan-400 font-semibold text-lg">
                                        Key Highlights
                                    </h4>

                                    <div className="grid md:grid-cols-2 gap-4 mt-5">
                                        {project.highlights.map((item, i) => (
                                            <div
                                                key={i}
                                                className="flex items-center gap-3"
                                            >
                                                <FaCheckCircle className="text-cyan-400" />
                                                <span className="text-gray-300">
                                                    {item}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Technologies */}

                                <div className="flex flex-wrap gap-3 mt-10">
                                    {project.technologies.map((tech, i) => (
                                        <span
                                            key={i}
                                            className="bg-slate-800 border border-cyan-500/20 text-cyan-400 px-4 py-2 rounded-full text-sm"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                {/* Project Links */}

                                <div className="flex gap-5 mt-10 flex-wrap">
                                    {project.github &&
                                        project.github !== "#" && (
                                            <a
                                                href={project.github}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center gap-2 bg-cyan-500 text-black px-6 py-3 rounded-xl font-semibold hover:bg-cyan-400 transition"
                                            >
                                                <FaGithub />
                                                GitHub →
                                            </a>
                                        )}

                                    {project.demo &&
                                        project.demo !== "#" && (
                                            <a
                                                href={project.demo}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center gap-2 border border-cyan-400 px-6 py-3 rounded-xl hover:bg-cyan-500 hover:text-black transition"
                                            >
                                                <FaExternalLinkAlt />
                                                Live Demo →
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
