
import { motion } from "framer-motion";
import {
  FaJava,
  FaPython,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaCss3Alt,
  FaDatabase,
  FaCode,
  FaServer,
} from "react-icons/fa";

import {
  SiJavascript,
  SiMysql,
  SiExpress,
  SiTailwindcss,
  SiPostman,
  SiScikitlearn,
} from "react-icons/si";

const categories = [
  {
    title: "Programming Languages",
    items: [
      { icon: <FaJava />, name: "Java" },
      { icon: <FaPython />, name: "Python" },
      { icon: <FaCode />, name: "C" },
      { icon: <FaDatabase />, name: "SQL" },
    ],
  },
  {
    title: "Web Technologies",
    items: [
      { icon: <FaHtml5 />, name: "HTML5" },
      { icon: <FaCss3Alt />, name: "CSS3" },
      { icon: <SiJavascript />, name: "JavaScript" },
    ],
  },
  {
    title: "Backend Development",
    items: [
      { icon: <FaNodeJs />, name: "Node.js" },
      { icon: <SiExpress />, name: "Express.js" },
      { icon: <FaServer />, name: "REST APIs" },
    ],
  },
  {
    title: "Machine Learning & Data",
    items: [
      { icon: <SiScikitlearn />, name: "Scikit-learn" },
      { icon: <FaDatabase />, name: "Pandas" },
      { icon: <FaCode />, name: "AST" },
      { icon: <FaCode />, name: "Radon" },
    ],
  },
  {
    title: "Data Analytics",
    items: [
      { icon: <FaCode />, name: "Power BI" },
      { icon: <FaDatabase />, name: "Excel" },
      { icon: <FaCode />, name: "DAX" },
      { icon: <FaDatabase />, name: "Power Query" },
    ],
  },
  {
    title: "Databases",
    items: [
      { icon: <SiMysql />, name: "MySQL" },
    ],
  },
  {
    title: "Developer Tools",
    items: [
      { icon: <FaGitAlt />, name: "Git" },
      { icon: <FaGithub />, name: "GitHub" },
      { icon: <SiPostman />, name: "Postman" },
      { icon: <FaServer />, name: "Render" },
      { icon: <FaCode />, name: "VS Code" },
    ],
  },
  {
    title: "Core Computer Science",
    items: [
      { icon: <FaCode />, name: "DSA" },
      { icon: <FaCode />, name: "OOP" },
      { icon: <FaDatabase />, name: "DBMS" },
      { icon: <FaServer />, name: "Operating Systems" },
      { icon: <FaServer />, name: "Computer Networks" },
      { icon: <FaServer />, name: "TCP/IP" },
    ],
  },
];

function Skills() {
  return (
    <section id="skills" className="py-24 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl font-bold text-center"
        >
          Technical <span className="text-cyan-400">Skills</span>
        </motion.h2>

        <p className="text-center text-gray-400 mt-5 max-w-3xl mx-auto">
          Programming languages, development technologies, machine learning
          tools, analytics platforms, and core computer science concepts.
        </p>

        <div className="space-y-16 mt-20">
          {categories.map((category, index) => (
            <div key={index}>
              <h3 className="text-3xl font-bold text-cyan-400 mb-8">
                {category.title}
              </h3>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                {category.items.map((skill, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ y: -8, scale: 1.05 }}
                    className="bg-slate-800 border border-slate-700 rounded-2xl p-6 text-center hover:border-cyan-500 transition-all"
                  >
                    <div className="text-5xl text-cyan-400 flex justify-center mb-5">
                      {skill.icon}
                    </div>

                    <h4 className="font-semibold">
                      {skill.name}
                    </h4>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
