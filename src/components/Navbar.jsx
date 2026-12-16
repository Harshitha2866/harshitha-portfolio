
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

const links = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Research", href: "#research" },
    { name: "Achievements", href: "#achievements" },
    { name: "Certifications", href: "#certifications" },
    { name: "Contact", href: "#contact" },
];

function Navbar() {
    const [active, setActive] = useState("home");
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            links.forEach((link) => {
                const section = document.querySelector(link.href);

                if (!section) return;

                const top = section.offsetTop - 120;
                const bottom = top + section.offsetHeight;

                if (window.scrollY >= top && window.scrollY < bottom) {
                    setActive(link.href.substring(1));
                }
            });
        };

        window.addEventListener("scroll", handleScroll);
        handleScroll();

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <motion.nav
            initial={{ y: -40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="fixed top-0 left-0 w-full z-50 bg-[#E9E7E3]/95 backdrop-blur-md border-b border-[#D8D4CE]"
        >
            <div className="max-w-7xl mx-auto px-6 min-h-16 flex items-center justify-between">

                {/* Logo */}

                <a
                    href="#home"
                    onClick={() => setMenuOpen(false)}
                    className="text-2xl font-bold tracking-tight text-[#8E7982] hover:text-[#70616A] transition duration-300"
                >
                    Harshitha
                </a>

                {/* Desktop Navigation */}

                <div className="hidden md:flex items-center gap-6 lg:gap-8">
                    {links.map((item) => (
                        <a
                            key={item.name}
                            href={item.href}
                            className={`text-sm transition duration-300 ${
                                active === item.href.substring(1)
                                    ? "text-[#8E7982] font-semibold"
                                    : "text-[#625F59] hover:text-[#8E7982]"
                            }`}
                        >
                            {item.name}
                        </a>
                    ))}
                </div>

                {/* Mobile Menu Button */}

                <button
                    className="md:hidden text-[#625F59] text-xl p-2"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label={menuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={menuOpen}
                >
                    {menuOpen ? <FaTimes /> : <FaBars />}
                </button>
            </div>

            {/* Mobile Navigation */}

            {menuOpen && (
                <div className="md:hidden bg-[#F2F0EC] border-t border-[#D8D4CE] px-6 py-4 flex flex-col gap-4">
                    {links.map((item) => (
                        <a
                            key={item.name}
                            href={item.href}
                            onClick={() => setMenuOpen(false)}
                            className={`text-sm py-1 transition duration-300 ${
                                active === item.href.substring(1)
                                    ? "text-[#8E7982] font-semibold"
                                    : "text-[#625F59] hover:text-[#8E7982]"
                            }`}
                        >
                            {item.name}
                        </a>
                    ))}
                </div>
            )}
        </motion.nav>
    );
}

export default Navbar;
