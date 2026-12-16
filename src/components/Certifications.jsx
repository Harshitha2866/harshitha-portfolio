
import { motion } from "framer-motion";
import { FaCertificate, FaExternalLinkAlt } from "react-icons/fa";

const professionalCertifications = [
    {
        title: "Data Analytics Job Simulation",
        organization: "Deloitte – Forage",
        date: "July 2025",
        file: "/certificates/Deloitte.pdf",
    },
    {
        title: "AI for Everyone",
        organization: "DeepLearning.AI – Coursera",
        date: "August 2026",
        file: "/certificates/AI%20For%20Everyone.png",
    },
    {
        title: "Artificial Intelligence Internship",
        organization: "Talent Trek",
        date: "December 2025",
        file: "/certificates/AI%20internship.png",
    },
    {
        title: "Adobe University Hackathon",
        organization: "Adobe – Unstop",
        date: "August 2026",
        file: "/certificates/adobe%20hackathon%20certiificate.pdf",
    },
    {
        title: "Amaravati Quantum Valley Hackathon 2025",
        organization: "Sri Vishnu Engineering College for Women",
        date: "September 2025",
        file: "/certificates/Quantam%20Hackathon.jpg",
    },
];

const nptelCertifications = [
    {
        title: "Cloud Computing",
        organization: "NPTEL – IIT Kharagpur",
        score: "Elite – 81%",
        file: "/certificates/cloud-computing.pdf",
    },
    {
        title: "Introduction to Internet of Things",
        organization: "NPTEL – IIT Kharagpur",
        score: "Elite – 76%",
        file: "/certificates/introduction-to-iot.pdf",
    },
    {
        title: "Database Management Systems",
        organization: "NPTEL",
        score: "42%",
        file: "/certificates/dbms.pdf",
    },
];

function CertificateRow({ cert, index, showScore = false }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.08 }}
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-5 border-b border-[#D8D4CE] last:border-b-0"
        >
            <div className="flex items-start gap-3">
                <FaCertificate className="text-[#A18C94] mt-1 shrink-0" />

                <div>
                    <h4 className="font-semibold text-[#393936]">
                        {cert.title}
                    </h4>

                    <p className="text-sm text-[#706D68] mt-1">
                        {cert.organization}
                    </p>

                    {cert.date && (
                        <p className="text-xs text-[#8E8983] mt-1">
                            {cert.date}
                        </p>
                    )}
                </div>
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-5 sm:shrink-0">
                {showScore && (
                    <span className="text-sm font-semibold text-[#8E7982]">
                        {cert.score}
                    </span>
                )}

                <a
                    href={cert.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#8E7982] hover:text-[#70616A] transition-colors whitespace-nowrap"
                >
                    View Certificate
                    <FaExternalLinkAlt className="text-xs" />
                </a>
            </div>
        </motion.div>
    );
}

function Certifications() {
    return (
        <section
            id="certifications"
            className="bg-[#E2DFDA] text-[#393936] py-20 px-6"
        >
            <div className="max-w-4xl mx-auto">

                {/* Section Heading */}

                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <p className="text-[#8E7982] uppercase tracking-[4px] text-center text-sm font-medium">
                        Learning & Development
                    </p>

                    <h2 className="text-4xl md:text-5xl font-bold text-center mt-4">
                        My <span className="text-[#A18C94]">Certifications</span>
                    </h2>

                    <p className="text-[#706D68] text-center mt-5 max-w-2xl mx-auto leading-7">
                        Professional learning, technical certifications
                        and hackathon experiences that support my growth
                        in technology.
                    </p>
                </motion.div>

                {/* Professional Certifications */}

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="mt-12 bg-[#F0EEEA] border border-[#D8D4CE] rounded-2xl p-6 md:p-8 shadow-sm"
                >
                    <h3 className="text-xl md:text-2xl font-bold mb-2">
                        Professional & Technical
                    </h3>

                    <p className="text-sm text-[#706D68] mb-2">
                        Industry learning, AI training and hackathon participation
                    </p>

                    <div className="border-t border-[#D8D4CE] mt-4">
                        {professionalCertifications.map((cert, index) => (
                            <CertificateRow
                                key={cert.title}
                                cert={cert}
                                index={index}
                            />
                        ))}
                    </div>
                </motion.div>

                {/* NPTEL Certifications */}

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="mt-6 bg-[#F0EEEA] border border-[#D8D4CE] rounded-2xl p-6 md:p-8 shadow-sm"
                >
                    <h3 className="text-xl md:text-2xl font-bold mb-2">
                        NPTEL Certifications
                    </h3>

                    <p className="text-sm text-[#706D68] mb-2">
                        Online courses and academic learning
                    </p>

                    <div className="border-t border-[#D8D4CE] mt-4">
                        {nptelCertifications.map((cert, index) => (
                            <CertificateRow
                                key={cert.title}
                                cert={cert}
                                index={index}
                                showScore={true}
                            />
                        ))}
                    </div>
                </motion.div>

            </div>
        </section>
    );
}

export default Certifications;
