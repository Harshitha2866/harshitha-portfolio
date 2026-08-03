import { motion } from "framer-motion";
import { FaEnvelope, FaPhone, FaGithub, FaLinkedin, FaMapMarkerAlt } from "react-icons/fa";

function Contact() {
    const contacts = [
        {
            icon: <FaEnvelope />,
            title: "Email",
            value: "harshitha280606@gmail.com",
            link: "mailto:harshitha280606@gmail.com",
        },
        {
            icon: <FaPhone />,
            title: "Phone",
            value: "+91 97040 82447",
            link: "tel:+919704082447",
        },
        {
            icon: <FaGithub />,
            title: "GitHub",
            value: "Harshitha2866",
            link: "https://github.com/Harshitha2866",
        },
        {
            icon: <FaLinkedin />,
            title: "LinkedIn",
            value: "Harshitha Minnikanti",
            link: "https://www.linkedin.com/in/harshitha-minnikanti-24a682354/",
        },
        {
            icon: <FaMapMarkerAlt />,
            title: "Location",
            value: "Narasaraopet, Andhra Pradesh",
            link: "https://maps.google.com/?q=Narasaraopet,Andhra+Pradesh"
        },
    ];

    return (
        <section id="contact" className="py-24 bg-slate-900 text-white">
            <div className="max-w-6xl mx-auto px-6">

                <h2 className="text-5xl font-bold text-center">
                    Contact <span className="text-cyan-400">Me</span>
                </h2>

                <p className="text-gray-400 text-center mt-5">
                    Feel free to connect with me.
                </p>

                <div className="grid md:grid-cols-2 gap-8 mt-16">

                    {contacts.map((item, i) => (
                        <motion.a
                            key={i}
                            href={item.link || "#"}
                            target={item.link?.startsWith("http") ? "_blank" : undefined}
                            rel={item.link?.startsWith("http") ? "noopener noreferrer" : undefined}
                            whileHover={{ y: -8 }}
                            className="bg-slate-800 border border-slate-700 rounded-2xl p-6 flex items-center gap-5 hover:border-cyan-500 transition"
                        >
                            <div className="text-3xl text-cyan-400">
                                {item.icon}
                            </div>

                            <div>
                                <h3 className="font-semibold">
                                    {item.title}
                                </h3>

                                <p className="text-gray-400">
                                    {item.value}
                                </p>
                            </div>

                        </motion.a>
                    ))}

                </div>

            </div>
        </section>
    );
}

export default Contact;