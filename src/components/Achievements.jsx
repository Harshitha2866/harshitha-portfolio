import { motion } from "framer-motion";
import {
  FaAward,
  FaGraduationCap,
  FaCertificate,
  FaUsers,
} from "react-icons/fa";

const achievements = [
  {
    icon: <FaAward />,
    title: "Reliance Foundation Undergraduate Scholarship",
    description:
      "Awarded the Reliance Foundation Undergraduate Scholarship in recognition of academic merit and potential.",
  },

  {
    icon: <FaGraduationCap />,
    title: "FFE-AFE Scholarship",
    description:
      "Recipient of the FFE-AFE Scholarship for consistent academic performance and excellence.",
  },

  {
    icon: <FaCertificate />,
    title: "NPTEL Certification",
    description:
      "Successfully completed the NPTEL Database Management Systems course with Elite certification.",
  },

  {
    icon: <FaUsers />,
    title: "RMF Club Event Coordinator",
    description:
      "Coordinated 6+ campus events, managed volunteers, and contributed to successful event execution for large student audiences.",
  },
];

function Achievements() {
  return (
    <section
      id="achievements"
      className="bg-[#0f172a] text-white py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-5xl font-bold text-center">
            Achievements &{" "}
            <span className="text-cyan-400">
              Leadership
            </span>
          </h2>

          <p className="text-center text-gray-400 mt-5 max-w-3xl mx-auto">
            Academic achievements, certifications, scholarships,
            and leadership experiences that reflect my continuous
            learning and active involvement beyond the classroom.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 mt-16">

          {achievements.map((item, index) => (

            <motion.div
              key={index}
              whileHover={{
                y: -8,
                scale: 1.02,
              }}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-8 hover:border-cyan-500/40 hover:shadow-cyan-500/20 hover:shadow-xl transition-all"
            >

              <div className="text-5xl text-cyan-400 mb-6">
                {item.icon}
              </div>

              <h3 className="text-2xl font-bold">
                {item.title}
              </h3>

              <p className="text-gray-400 mt-5 leading-8">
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