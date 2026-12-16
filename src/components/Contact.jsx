
import { motion } from "framer-motion";
import {
    FaEnvelope,
    FaPhone,
    FaGithub,
    FaLinkedin,
    FaMapMarkerAlt,
} from "react-icons/fa";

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
            link: "https://maps.google.com/?q=Narasaraopet,Andhra+Pradesh",
        },
    ];

    return (
        <section
            id="contact"
            className="py-24 px-6 bg-[#E9E7E3] text-[#393936]"
        >
            <div className="max-w-6xl mx-auto">

                {/* Section Heading */}

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <p className="text-[#8E7982] uppercase tracking-[4px] text-center text-sm font-medium">
                        Get In Touch
                    </p>

                    <h2 className="text-4xl md:text-5xl font-bold text-center mt-4">
                        Contact <span className="text-[#A18C94]">Me</span>
                    </h2>

                    <p className="text-[#706D68] text-center mt-6 max-w-2xl mx-auto leading-8">
                        Feel free to reach out for opportunities,
                        collaborations, project discussions or simply
                        to connect.
                    </p>
                </motion.div>

                {/* Contact Cards */}

                <div className="grid sm:grid-cols-2 gap-6 mt-16">

                    {contacts.map((item, index) => (
                        <motion.a
                            key={item.title}
                            href={item.link}
                            target={
                                item.link.startsWith("http")
                                    ? "_blank"
                                    : undefined
                            }
                            rel={
                                item.link.startsWith("http")
                                    ? "noopener noreferrer"
                                    : undefined
                            }
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{
                                duration: 0.5,
                                delay: index * 0.08,
                            }}
                            whileHover={{ y: -4 }}
                            className="bg-[#F0EEEA] border border-[#D8D4CE] rounded-xl p-7 flex items-center gap-5 hover:border-[#A18C94]/60 hover:shadow-lg hover:shadow-[#393936]/5 transition-all duration-300"
                        >

                            <div className="w-12 h-12 shrink-0 rounded-lg bg-[#E5DFE0] flex items-center justify-center text-xl text-[#8E7982]">
                                {item.icon}
                            </div>

                            <div className="min-w-0">
                                <h3 className="font-semibold text-lg text-[#393936]">
                                    {item.title}
                                </h3>

                                <p className="text-[#706D68] mt-1 break-words text-sm">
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
