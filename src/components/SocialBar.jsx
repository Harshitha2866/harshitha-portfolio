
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
        aria-label="GitHub"
        className="bg-[#1C293B] p-4 rounded-full text-[#83BDB5] border border-slate-700/70 hover:bg-[#83BDB5] hover:text-[#121827] hover:-translate-y-1 transition-all duration-300"
      >
        <FaGithub size={20} />
      </a>

      <a
        href="https://www.linkedin.com/in/harshitha-minnikanti-24a682354/"
        target="_blank"
        rel="noreferrer"
        aria-label="LinkedIn"
        className="bg-[#1C293B] p-4 rounded-full text-[#83BDB5] border border-slate-700/70 hover:bg-[#83BDB5] hover:text-[#121827] hover:-translate-y-1 transition-all duration-300"
      >
        <FaLinkedin size={20} />
      </a>

      <a
        href="mailto:harshitha280606@gmail.com"
        aria-label="Email"
        className="bg-[#1C293B] p-4 rounded-full text-[#83BDB5] border border-slate-700/70 hover:bg-[#83BDB5] hover:text-[#121827] hover:-translate-y-1 transition-all duration-300"
      >
        <FaEnvelope size={20} />
      </a>
    </motion.div>
  );
}

export default SocialBar;
