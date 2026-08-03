import { motion } from "framer-motion";
import { useEffect, useState } from "react";

function Navbar() {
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
    const [active, setActive] = useState("home");
    useEffect(() => {
        const handleScroll = () => {
            const sections = links.map((link) =>
                document.querySelector(link.href)
            );

            sections.forEach((section) => {
                if (!section) return;

                const top = section.offsetTop - 100;
                const height = section.offsetHeight;

                if (
                    window.scrollY >= top &&
                    window.scrollY < top + height
                ) {
                    setActive(section.id);
                }
            });
        };

        window.addEventListener("scroll", handleScroll);

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <motion.nav
            initial={{ y: -60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-slate-950/70 border-b border-slate-800"
        >
            <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

                <a
                    href="#home"
                    className="text-2xl font-bold text-cyan-400 hover:text-cyan-300 transition"
                >
                    Harshitha
                </a>

                <div className="hidden md:flex items-center gap-8">

                    {links.map((item) => (
                        <a
                            key={item.name}
                            href={item.href}
                            className={`transition duration-300 ${active === item.href.substring(1)
                                    ? "text-cyan-400 font-semibold"
                                    : "text-gray-300 hover:text-cyan-400"
                                }`}
                        >
                            {item.name}
                        </a>
                    ))}

                </div>

            </div>
        </motion.nav>
    );
}

export default Navbar;