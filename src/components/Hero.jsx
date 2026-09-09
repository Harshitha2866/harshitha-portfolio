import { motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import profile from "../assets/profile.jpg";

function Hero() {
    return (
        <section
            id="home"
            className="relative overflow-hidden min-h-screen pt-20 bg-[#0f172a] text-white flex items-center"
        >
            {/* Background Glow */}
            <div className="absolute top-20 right-20 w-96 h-96 bg-cyan-500/20 rounded-full blur-[120px]"></div>
            <div className="absolute bottom-10 left-20 w-72 h-72 bg-blue-500/20 rounded-full blur-[120px]"></div>

            <div className="relative max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">

                {/* Left Side */}
                <motion.div
                    initial={{ opacity: 0, x: -80 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <p className="text-cyan-400 text-lg mb-3">
                        Hello, I'm
                    </p>

                    <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-tight">
                        Harshitha
                        <br />
                        <span className="text-cyan-400">
                            Minnikanti
                        </span>
                    </h1>

                    <h2 className="text-xl md:text-2xl mt-6 text-gray-300">
                        AI & Data Science Undergraduate Student 
                    </h2>

                    <p className="text-gray-400 mt-8 leading-8 max-w-xl">
                        Passionate about full-stack development, artificial intelligence,
                        and building modern applications that solve real-world problems
                        through technology and continuous learning.
                    </p>

                    {/* Buttons */}
                    <div className="flex flex-wrap gap-5 mt-10">

                        <a
                            href="#projects"
                            className="bg-cyan-500 hover:bg-cyan-400 text-black px-7 py-3 rounded-xl font-semibold transition-all duration-300"
                        >
                            View Projects
                        </a>

                        <a
                            href="/resume.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="border border-cyan-400 px-7 py-3 rounded-xl hover:bg-cyan-500 hover:text-black transition-all duration-300"
                        >
                            Resume
                        </a>

                    </div>

                    {/* Stats */}
                    <div className="flex flex-wrap gap-10 mt-12">

                        <div>
                            <h3 className="text-3xl font-bold text-cyan-400">
                                9.09
                            </h3>
                            <p className="text-gray-400">
                                CGPA
                            </p>
                        </div>

                        <div>
                            <h3 className="text-3xl font-bold text-cyan-400">
                                3+
                            </h3>
                            <p className="text-gray-400">
                                Major Projects
                            </p>
                        </div>

                        <div>
                            <h3 className="text-3xl font-bold text-cyan-400">
                                160+
                            </h3>
                            <p className="text-gray-400">
                                DSA Problems
                            </p>
                        </div>

                    </div>

                    {/* Social Icons */}
                    <div className="flex gap-7 mt-10 text-3xl">

                        <a
                            href="https://github.com/Harshitha2866"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <FaGithub className="hover:text-cyan-400 transition duration-300" />
                        </a>

                        <a
                            href="https://www.linkedin.com/in/harshitha-minnikanti-24a682354/"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <FaLinkedin className="hover:text-cyan-400 transition duration-300" />
                        </a>

                    </div>

                </motion.div>

                {/* Right Side */}
                <motion.div
                    initial={{ opacity: 0, x: 80 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1 }}
                    className="flex justify-center"
                >

                    <motion.div
                        animate={{ y: [0, -10, 0] }}
                        transition={{
                            repeat: Infinity,
                            duration: 4,
                            ease: "easeInOut",
                        }}
                        className="relative"
                    >

                        <div className="absolute inset-0 rounded-full bg-cyan-500 blur-[90px] opacity-30"></div>

                        <img
                            src={profile}
                            alt="Harshitha Minnikanti"
                            className="relative w-72 h-72 md:w-80 md:h-80 rounded-full object-cover border-4 border-cyan-400 shadow-2xl"
                        />

                    </motion.div>

                </motion.div>

            </div>
        </section>
    );
}

export default Hero;