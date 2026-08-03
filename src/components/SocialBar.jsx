import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { motion } from "framer-motion";

function SocialBar() {
  return (
    <motion.div
      initial={{ x: -80 }}
      animate={{ x: 0 }}
      transition={{ delay: 1 }}
      className="fixed left-6 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-5 z-50"
    >
      <a
        href="https://github.com/Harshitha2866"
        target="_blank"
        rel="noreferrer"
        className="bg-slate-800 p-4 rounded-full text-cyan-400 hover:bg-cyan-500 hover:text-black transition"
      >
        <FaGithub />
      </a>

      <a
        href="https://www.linkedin.com/in/harshitha-minnikanti-24a682354/"
        target="_blank"
        rel="noreferrer"
        className="bg-slate-800 p-4 rounded-full text-cyan-400 hover:bg-cyan-500 hover:text-black transition"
      >
        <FaLinkedin />
      </a>

      <a
        href="mailto:harshitha280606@gmail.com"
        className="bg-slate-800 p-4 rounded-full text-cyan-400 hover:bg-cyan-500 hover:text-black transition"
      >
        <FaEnvelope />
      </a>
    </motion.div>
  );
}

export default SocialBar;