import { motion } from "framer-motion";
import { FaGraduationCap, FaLaptopCode, FaBullseye } from "react-icons/fa";

function About() {
    return (
        <section
            id="about"
            className="bg-slate-950 text-white py-24 px-6"
        >
            <div className="max-w-6xl mx-auto">

                <motion.h2
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-5xl font-bold text-center"
                >
                    About <span className="text-cyan-400">Me</span>
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="text-center text-gray-400 mt-6 max-w-3xl mx-auto leading-8"
                >
                    I'm <span className="text-cyan-400 font-semibold">Harshitha Minnikanti</span>,
                    an Artificial Intelligence & Data Science undergraduate student with a passion
                    for learning, innovation and creating technology-driven solutions.
                    I enjoy exploring diverse areas of computing, working on impactful
                    projects and continuously expanding my knowledge through practical
                    experience and lifelong learning.
                </motion.p>

                <div className="grid md:grid-cols-3 gap-8 mt-16">

                    {/* Card 1 */}

                    <motion.div
                        whileHover={{ y: -10 }}
                        className="bg-slate-900 border border-slate-800 rounded-2xl p-8"
                    >
                        <FaGraduationCap className="text-5xl text-cyan-400 mb-6" />

                        <h3 className="text-2xl font-bold mb-6">
                            Education
                        </h3>

                        <h4 className="text-xl font-semibold">
                            B.Tech – Artificial Intelligence & Data Science
                        </h4>

                        <p className="text-cyan-400 mt-2">
                            Shri Vishnu Engineering College for Women
                        </p>

                        <p className="text-gray-400 mt-2">
                            2024 – 2028
                        </p>

                        <div className="mt-6 space-y-3">

                            <div className="flex justify-between">
                                <span className="text-gray-400">Current CGPA</span>
                                <span className="text-cyan-400 font-semibold">
                                    9.09 / 10
                                </span>
                            </div>

                            <div className="flex justify-between">
                                <span className="text-gray-400">Scholarships</span>
                                <span className="text-cyan-400 font-semibold">
                                    Reliance & FFE
                                </span>
                            </div>

                            <div className="flex justify-between">
                                <span className="text-gray-400">Research</span>
                                <span className="text-cyan-400 font-semibold">
                                    1 Conference Paper
                                </span>
                            </div>

                        </div>

                    </motion.div>


                    {/* Card 2 */}

                    <motion.div
                        whileHover={{ y: -10 }}
                        className="bg-slate-900 border border-slate-800 rounded-2xl p-8"
                    >

                        <FaLaptopCode className="text-5xl text-cyan-400 mb-6" />

                        <h3 className="text-2xl font-bold mb-4">
                            Interests
                        </h3>

                        <p className="text-gray-400 leading-8">
                            • Full Stack Development
                            <br />
                            • Artificial Intelligence
                            <br />
                            • Machine Learning
                            <br />
                            • Data Analytics
                            <br />
                            • Problem Solving
                        </p>

                    </motion.div>

                    {/* Card 3 */}

                    <motion.div
                        whileHover={{ y: -10 }}
                        className="bg-slate-900 border border-slate-800 rounded-2xl p-8"
                    >

                        <FaBullseye className="text-5xl text-cyan-400 mb-6" />

                        <h3 className="text-2xl font-bold mb-4">
                            Career Goal
                        </h3>

                        <p className="text-gray-400 leading-8">
                            Passionate about continuous learning,
                            solving real-world challenges, and building
                            innovative technology solutions that create
                            meaningful impact through collaboration and creativity.
                        </p>

                    </motion.div>

                </div>

            </div>
        </section>
    );
}

export default About;