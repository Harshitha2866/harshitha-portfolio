
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import profile from "../assets/profile.jpg";

function Hero() {
    return (
        <section
            id="home"
            className="relative overflow-hidden min-h-screen pt-24 bg-[#E9E7E3] text-[#393936] flex items-center"
        >
            <div className="relative max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">

                {/* Main Content */}

                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    

                    <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight">
                        Harshitha
                        <br />
                        <span className="text-[#A18C94]">
                            Minnikanti
                        </span>
                    </h1>

                    <h2 className="text-xl md:text-2xl mt-6 text-[#575550]">
                        AI & Data Science Undergraduate Student
                    </h2>

                    <p className="text-[#706D68] mt-8 leading-8 max-w-xl">
                        B.Tech student with a strong interest in software
                        development, machine learning, data analytics, and
                        computer networks. I build practical applications
                        using Python, Java, C, SQL, and web technologies.
                    </p>

                    {/* Buttons */}

                    <div className="flex flex-wrap gap-5 mt-10">

                        <a
                            href="#projects"
                            className="bg-[#A18C94] hover:bg-[#8E7982] text-white px-7 py-3 rounded-lg font-medium transition-all duration-300"
                        >
                            View Projects
                        </a>

                        <a
                            href="/resume.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="border border-[#A18C94] text-[#65545C] px-7 py-3 rounded-lg hover:bg-[#DCD4D5] transition-all duration-300"
                        >
                            View Resume
                        </a>

                    </div>

                    {/* Statistics */}

                    <div className="flex flex-wrap gap-10 mt-12">

                        <div>
                            <h3 className="text-3xl font-bold text-[#8E7982]">
                                9.09
                            </h3>
                            <p className="text-[#706D68]">CGPA</p>
                        </div>

                        <div>
                            <h3 className="text-3xl font-bold text-[#8E7982]">
                                4
                            </h3>
                            <p className="text-[#706D68]">Featured Projects</p>
                        </div>

                        <div>
                            <h3 className="text-3xl font-bold text-[#8E7982]">
                                270+
                            </h3>
                            <p className="text-[#706D68]">LeetCode Problems</p>
                        </div>

                    </div>

                    {/* Social Links */}

                    <div className="flex gap-7 mt-10 text-2xl">

                        <a
                            href="https://github.com/Harshitha2866"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="GitHub"
                            className="text-[#77736D] hover:text-[#A18C94] transition duration-300"
                        >
                            <FaGithub />
                        </a>

                        <a
                            href="https://www.linkedin.com/in/harshitha-minnikanti-24a682354/"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="LinkedIn"
                            className="text-[#77736D] hover:text-[#A18C94] transition duration-300"
                        >
                            <FaLinkedin />
                        </a>

                    </div>
                </motion.div>

                {/* Profile Image */}

                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1 }}
                    className="flex justify-center"
                >
                    <motion.div
                        animate={{ y: [0, -8, 0] }}
                        transition={{
                            repeat: Infinity,
                            duration: 5,
                            ease: "easeInOut",
                        }}
                        className="relative"
                    >
                        <img
                            src={profile}
                            alt="Harshitha Minnikanti"
                            className="relative w-72 h-72 md:w-80 md:h-80 rounded-full object-cover border-[5px] border-[#D0C5C6] shadow-xl shadow-[#393936]/10"
                        />
                    </motion.div>
                </motion.div>

            </div>
        </section>
    );
}

export default Hero;
