
import { FaGithub, FaLinkedin, FaHeart } from "react-icons/fa";

function Footer() {
    return (
        <footer className="bg-[#E2DFDA] text-[#706D68] border-t border-[#D8D4CE] px-6 py-10">

            <div className="max-w-7xl mx-auto">

                <div className="flex flex-col md:flex-row items-center justify-between gap-6">

                    {/* Name and Description */}

                    <div className="text-center md:text-left">
                        <a
                            href="#home"
                            className="text-2xl font-bold text-[#8E7982] hover:text-[#70616A] transition"
                        >
                            Harshitha Minnikanti
                        </a>

                        <p className="text-sm mt-2">
                            AI & Data Science Undergraduate
                        </p>
                    </div>

                    {/* Social Links */}

                    <div className="flex items-center gap-6 text-2xl">

                        <a
                            href="https://github.com/Harshitha2866"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="GitHub"
                            className="text-[#706D68] hover:text-[#A18C94] transition duration-300"
                        >
                            <FaGithub />
                        </a>

                        <a
                            href="https://www.linkedin.com/in/harshitha-minnikanti-24a682354/"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="LinkedIn"
                            className="text-[#706D68] hover:text-[#A18C94] transition duration-300"
                        >
                            <FaLinkedin />
                        </a>

                    </div>

                </div>

                <div className="border-t border-[#D8D4CE] mt-8 pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-sm">

                    <p>
                        © {new Date().getFullYear()} Harshitha Minnikanti.
                        All rights reserved.
                    </p>

                   

                </div>

            </div>

        </footer>
    );
}

export default Footer;
