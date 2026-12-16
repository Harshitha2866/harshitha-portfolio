
import { motion } from "framer-motion";
import {
    FaGraduationCap,
    FaLaptopCode,
    FaBullseye,
} from "react-icons/fa";

function About() {
    const cards = [
        {
            icon: <FaGraduationCap />,
            title: "Education",
            content: (
                <>
                    <h4 className="text-xl font-semibold text-[#393936]">
                        B.Tech – Artificial Intelligence & Data Science
                    </h4>

                    <p className="text-[#8E7982] mt-3 font-medium">
                        Sri Vishnu Engineering College for Women
                    </p>

                    <p className="text-[#706D68] mt-2">
                        2024 – 2028
                    </p>

                    <div className="mt-7 space-y-4">
                        <div className="flex justify-between gap-3">
                            <span className="text-[#706D68]">Current CGPA</span>
                            <span className="text-[#8E7982] font-semibold">
                                9.09 / 10
                            </span>
                        </div>

                        <div className="flex justify-between gap-3">
                            <span className="text-[#706D68]">Scholarships</span>
                            <span className="text-[#8E7982] font-semibold text-right">
                                Reliance & FFE
                            </span>
                        </div>

                        <div className="flex justify-between gap-3">
                            <span className="text-[#706D68]">Research</span>
                            <span className="text-[#8E7982] font-semibold">
                                Conference Paper
                            </span>
                        </div>
                    </div>
                </>
            ),
        },
        {
            icon: <FaLaptopCode />,
            title: "Interests",
            content: (
                <ul className="space-y-4 text-[#706D68]">
                    {[
                        "Full Stack Development",
                        "Artificial Intelligence",
                        "Machine Learning",
                        "Data Analytics",
                        "Problem Solving",
                    ].map((interest) => (
                        <li key={interest} className="flex items-center gap-3">
                            <span className="text-[#A18C94]">◆</span>
                            {interest}
                        </li>
                    ))}
                </ul>
            ),
        },
        {
            icon: <FaBullseye />,
            title: "Career Goal",
            content: (
                <p className="text-[#706D68] leading-8">
                    Passionate about continuous learning, solving real-world
                    challenges, and building innovative technology solutions
                    that create meaningful impact through collaboration and
                    creativity.
                </p>
            ),
        },
    ];

    return (
        <section
            id="about"
            className="bg-[#E2DFDA] text-[#393936] py-24 px-6"
        >
            <div className="max-w-6xl mx-auto">

                {/* Heading */}

                <motion.div
                    initial={{ opacity: 0, y: 35 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <p className="text-[#8E7982] uppercase tracking-[4px] text-center text-sm font-medium">
                        Get to know me
                    </p>

                    <h2 className="text-4xl md:text-5xl font-bold text-center mt-4 text-[#393936]">
                        About <span className="text-[#A18C94]">Me</span>
                    </h2>

                    <p className="text-center text-[#706D68] mt-6 max-w-3xl mx-auto leading-8">
                        I'm Harshitha Minnikanti, an Artificial Intelligence
                        & Data Science undergraduate student with a passion
                        for learning, innovation and creating technology-driven
                        solutions. I enjoy exploring diverse areas of computing,
                        working on practical projects and continuously expanding
                        my knowledge.
                    </p>
                </motion.div>

                {/* About Cards */}

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">

                    {cards.map((card, index) => (
                        <motion.div
                            key={card.title}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{
                                duration: 0.5,
                                delay: index * 0.15,
                            }}
                            whileHover={{ y: -5 }}
                            className="bg-[#F0EEEA] border border-[#D8D4CE] rounded-xl p-8 hover:border-[#A18C94]/60 hover:shadow-lg hover:shadow-[#393936]/5 transition-all duration-300"
                        >
                            <div className="text-3xl text-[#A18C94] mb-6">
                                {card.icon}
                            </div>

                            <h3 className="text-2xl font-bold mb-6 text-[#393936]">
                                {card.title}
                            </h3>

                            {card.content}
                        </motion.div>
                    ))}

                </div>
            </div>
        </section>
    );
}

export default About;
