import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-[#020617] border-t border-slate-800 text-white py-10">

      <div className="max-w-6xl mx-auto px-6 flex flex-col items-center">

        <h2 className="text-2xl font-bold text-cyan-400">
          Harshitha Minnikanti
        </h2>

        <p className="text-gray-400 mt-3 text-center">
          AI & Data Science Undergraduate
        </p>

        <div className="flex gap-6 text-2xl mt-6">

          <a
            href="https://github.com/Harshitha2866"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cyan-400 transition"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/harshitha-minnikanti-24a682354/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cyan-400 transition"
          >
            <FaLinkedin />
          </a>

          <a
            href="mailto:harshitha280606@gmail.com"
            className="hover:text-cyan-400 transition"
          >
            <FaEnvelope />
          </a>

        </div>

        <p className="text-gray-500 text-sm mt-8">
          © {new Date().getFullYear()} Harshitha Minnikanti. All Rights Reserved.
        </p>

      </div>

    </footer>
  );
}

export default Footer;