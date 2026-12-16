
import { motion } from "framer-motion";
import {
    FaAward,
    FaTrophy,
    FaStar,
    FaUsers,
    FaCertificate,
} from "react-icons/fa";

const achievements = [
    {
        icon: <FaAward />,
        title: "FFE-AFE National Scholarship",
        category: "Scholarship",
        description:
            "Selected for the Foundation for Excellence scholarship from over 200,000 applicants.",
    },
    {
        icon: <FaAward />,
        title: "Reliance Foundation Scholarship",
        category: "Scholarship",
        description:
            "Awarded the Reliance Foundation Scholarship based on examination merit.",
    },
    {
        icon: <FaTrophy />,
        title: "Amaravati Quantum Valley Hackathon 2025",
        category: "Hackathon",
        description:
            "Developed a working prototype within a 24-hour hackathon, using a graph-based algorithm for supply-chain optimization.",
    },
    {
        icon: <FaCertificate />,
        title: "NPTEL Certifications",
        category: "Academic Achievement",
        description:
            "Earned Elite certificates in Cloud Computing (81%) and Introduction to IoT (76%) from IIT Kharagpur.",
    },
    {
        icon: <FaUsers />,
        title: "Event Coordinator – RMF Club",
        category: "Leadership",
        description:
            "Coordinated 6 campus events involving logistics, volunteers and live execution for more than 300 attendees.",
    },
    {
        icon: <FaStar />,
        title: "Event Anchor & Social Media Manager",
        category: "Leadership",
        description:
            "Anchored 5 campus events and managed social media activities for the Rock Me Fab (RMF) Club.",
    },
];

function Achievements() {
    return (
        <section
            id="achievements"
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
                        Milestones & Recognition
                    </p>

                    <h2 className="text-4xl md:text-5xl font-bold text-center mt-4">
                        Achievements &{" "}
                        <span className="text-[#A18C94]">Leadership</span>
                    </h2>

                    <p className="text-[#706D68] text-center mt-6 max-w-3xl mx-auto leading-8">
                        Academic recognition, technical experiences and
                        leadership activities that have contributed to my
                        personal and professional growth.
                    </p>
                </motion.div>

                {/* Achievement Cards */}

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7 mt-16">

                    {achievements.map((item, index) => (
                        <motion.div
                            key={item.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{
                                duration: 0.5,
                                delay: index * 0.08,
                            }}
                            whileHover={{ y: -5 }}
                            className="bg-[#F0EEEA] border border-[#D8D4CE] rounded-xl p-8 hover:border-[#A18C94]/60 hover:shadow-lg hover:shadow-[#393936]/5 transition-all duration-300"
                        >

                            <div className="w-12 h-12 rounded-lg bg-[#E5DFE0] flex items-center justify-center text-xl text-[#8E7982] mb-6">
                                {item.icon}
                            </div>

                            <p className="text-[#8E7982] uppercase tracking-wider text-xs font-semibold mb-3">
                                {item.category}
                            </p>

                            <h3 className="text-xl font-bold text-[#393936] mb-4">
                                {item.title}
                            </h3>

                            <p className="text-[#706D68] leading-7 text-sm">
                                {item.description}
                            </p>

                        </motion.div>
                    ))}

                </div>
            </div>
        </section>
    );
}

export default Achievements;
