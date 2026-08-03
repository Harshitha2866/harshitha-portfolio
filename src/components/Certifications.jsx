import { motion } from "framer-motion";
import {
  FaCertificate,
  FaExternalLinkAlt,
} from "react-icons/fa";

const certifications = [
  {
    title: "NPTEL – Database Management System",
    issuer: "NPTEL • IIT Kharagpur",
    file: "/nptel-dbms.pdf",
  },
  {
    title: "Programming using Java",
    issuer: "Infosys Springboard",
    file: "/infosys-java.pdf",
  },
  {
    title: "Data Analytics Job Simulation",
    issuer: "Deloitte (Forage)",
    file: "/deloitte.pdf",
  },
  {
    title: "Artificial Intelligence Internship",
    issuer: "Talent Trek",
    file: "/ai-internship.pdf",
  },
];

function Certifications() {
  return (
    <section
      id="certifications"
      className="bg-slate-800 text-white py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl font-bold text-center"
        >
          <span className="text-cyan-400">Certifications</span>
        </motion.h2>

        <p className="text-center text-gray-400 mt-5 max-w-3xl mx-auto">
          Professional certifications and technical learning that
          strengthen my knowledge across software development,
          artificial intelligence, and data analytics.
        </p>

        <div className="grid md:grid-cols-2 gap-8 mt-16">

          {certifications.map((cert, index) => (

            <motion.div
              key={index}
              whileHover={{ y: -8, scale: 1.02 }}
              className="bg-slate-900 border border-slate-700 rounded-2xl p-8 hover:border-cyan-500 transition"
            >

              <FaCertificate className="text-5xl text-cyan-400 mb-6" />

              <h3 className="text-2xl font-bold">
                {cert.title}
              </h3>

              <p className="text-gray-400 mt-3">
                {cert.issuer}
              </p>

              <a
                href={cert.file}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-8 bg-cyan-500 hover:bg-cyan-400 text-black px-6 py-3 rounded-xl font-semibold transition"
              >
                <FaExternalLinkAlt />
                View Certificate
              </a>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default Certifications;