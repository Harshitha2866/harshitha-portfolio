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
        title: "Library Management System",
        image: libraryBanner,

        description:
            "Full-stack Library Management System with role-based Admin/User authentication, protected REST APIs, MySQL database integration and book borrowing/returning with real-time copy tracking.",

        highlights: [
            "Book Search & Filtering",
            "CRUD Operations",
            "Rent / Return Management",
            "RESTful APIs",
            "Backend Deployed on Render",
        ],

        technologies: [
            "React",
            "Node.js",
            "Express.js",
            "MySQL",
            "REST API",
        ],

        github:
            "https://github.com/Harshitha2866/library-management-system-web",

        demo:
            "https://library-management-system-html.netlify.app/",
    },

    {
        title: "TCP File Transfer System with Web Dashboard",

        image: tcpBanner,

        description:
            "Developed a TCP-based file transfer system in C using Winsock and extended it with a modern web dashboard built using Node.js and Express. Users can upload, download, browse, search, and delete files through an intuitive interface, showcasing TCP socket programming, REST API development, and full-stack integration.",
        highlights: [
            "Web-based File Upload",
            "Download & Delete Files",
            "File Listing Dashboard",
            "REST API Integration",
            "TCP Socket Communication",
            "Live Deployment on Render"
        ],

        technologies: [
            "C",
            "Winsock",
            "TCP Socket Programming",
            "Node.js",
            "Express.js",
            "HTML",
            "CSS",
            "JavaScript",
            "REST API",
            "Multer"
        ],

        github:
            "https://github.com/Harshitha2866/tcp-file-transfer-system-c",

        demo: "https://tcp-file-transfer-system.onrender.com/",
    },
    {
        title: "Customer Segmentation Engine",

        image: powerbiBanner,

        description:
            "Built an interactive Power BI dashboard to analyze customer purchasing behavior using RFM segmentation, DAX measures, and dynamic visualizations for business insights.",

        highlights: [
            "RFM Segmentation",
            "6+ DAX Measures",
            "4 KPI Cards",
            "5+ Interactive Visuals",
            "Dynamic Slicer",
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
                        A collection of projects demonstrating my experience in
                        full-stack development, networking, and data analytics
                        through practical, real-world applications.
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
                            className="grid lg:grid-cols-2 overflow-hidden rounded-3xl
              bg-slate-900 border border-slate-800
              hover:border-cyan-500/40
              hover:shadow-cyan-500/20
              hover:shadow-2xl
              transition-all duration-500"
                        >

                            {/* Left - Banner */}

                            <div className="bg-[#111827] flex justify-center items-center p-8">

                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full max-h-80 object-contain transition duration-500 hover:scale-105"
                                />

                            </div>

                            {/* Right */}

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
                                    <span>{project.technologies.length} Technologies</span>
                                    <span>•</span>
                                    <span>{project.highlights.length} Features</span>
                                </div>

                                <p className="text-gray-400 leading-8">
                                    {project.description}
                                </p>

                                {/* Highlights */}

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

                                {/* Tech Stack */}

                                <div className="flex flex-wrap gap-3 mt-10">

                                    {project.technologies.map((tech, i) => (

                                        <span
                                            key={i}
                                            className="bg-slate-800
                      border border-cyan-500/20
                      text-cyan-400
                      px-4
                      py-2
                      rounded-full
                      text-sm"
                                        >
                                            {tech}
                                        </span>

                                    ))}

                                </div>

                                {/* Buttons */}

                                <div className="flex gap-5 mt-10 flex-wrap">

                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="flex items-center gap-2 bg-cyan-500 text-black px-6 py-3 rounded-xl font-semibold hover:bg-cyan-400 transition"
                                    >
                                        <FaGithub />
                                        GitHub →
                                    </a>

                                    {project.demo !== "#" && (

                                        <a
                                            href={project.demo}
                                            target="_blank"
                                            rel="noreferrer"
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