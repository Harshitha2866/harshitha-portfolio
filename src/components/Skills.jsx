
import { motion } from "framer-motion";
import {
    FaCode,
    FaServer,
    FaDatabase,
    FaBrain,
    FaGlobe,
    FaTools,
    FaLaptopCode,
} from "react-icons/fa";

const skillCategories = [
    {
        title: "Programming Languages",
        icon: <FaCode />,
        skills: ["Java", "Python", "C", "SQL"],
    },
    {
        title: "Backend Development",
        icon: <FaServer />,
        skills: [
            "Node.js",
            "Express.js",
            "REST APIs",
            "JWT Authentication",
            "HTTP",
        ],
    },
    {
        title: "Databases",
        icon: <FaDatabase />,
        skills: ["MySQL"],
    },
    {
        title: "AI & Machine Learning",
        icon: <FaBrain />,
        skills: [
            "Scikit-learn",
            "Machine Learning",
            "AST",
            "Radon",
        ],
    },
    {
        title: "Web Technologies",
        icon: <FaGlobe />,
        skills: [
            "HTML5",
            "CSS3",
            "JavaScript",
            "TypeScript",
        ],
    },
    {
        title: "Tools & Platforms",
        icon: <FaTools />,
        skills: [
            "Git",
            "GitHub",
            "VS Code",
            "Render",
            "Claude Code",
        ],
    },
    {
        title: "Core Computer Science",
        icon: <FaLaptopCode />,
        skills: [
            "Data Structures & Algorithms",
            "OOP",
            "DBMS",
            "Operating Systems",
            "Computer Networks",
            "TCP/IP",
        ],
    },
];

function Skills() {
    return (
        <section
            id="skills"
            className="bg-[#E9E7E3] text-[#393936] py-24 px-6"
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
                        My Technical Expertise
                    </p>

                    <h2 className="text-4xl md:text-5xl font-bold text-center mt-4">
                        Technical <span className="text-[#A18C94]">Skills</span>
                    </h2>

                    <p className="text-[#706D68] text-center mt-6 max-w-3xl mx-auto leading-8">
                        Technologies, tools and concepts I use to build
                        applications, solve problems and explore new ideas.
                    </p>
                </motion.div>

                {/* Skills Grid */}

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7 mt-16">

                    {skillCategories.map((category, index) => (
                        <motion.div
                            key={category.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{
                                duration: 0.5,
                                delay: index * 0.08,
                            }}
                            whileHover={{ y: -5 }}
                            className="bg-[#F0EEEA] border border-[#D8D4CE] rounded-xl p-7 hover:border-[#A18C94]/60 hover:shadow-lg hover:shadow-[#393936]/5 transition-all duration-300"
                        >
                            <div className="flex items-center gap-4 mb-7">

                                <div className="w-11 h-11 rounded-lg bg-[#E5DFE0] flex items-center justify-center text-[#8E7982] text-xl">
                                    {category.icon}
                                </div>

                                <h3 className="text-lg font-semibold text-[#393936]">
                                    {category.title}
                                </h3>

                            </div>

                            <div className="flex flex-wrap gap-3">

                                {category.skills.map((skill) => (
                                    <span
                                        key={skill}
                                        className="bg-[#E7E3DE] border border-[#D8D4CE] text-[#625F59] px-3 py-2 rounded-lg text-sm hover:bg-[#DDD5D7] hover:border-[#A18C94]/50 transition duration-300"
                                    >
                                        {skill}
                                    </span>
                                ))}

                            </div>
                        </motion.div>
                    ))}

                </div>
            </div>
        </section>
    );
}

export default Skills;
