
import { motion } from "framer-motion";
import { FaBookOpen, FaFilePdf } from "react-icons/fa";

function Research() {
    return (
        <section
            id="research"
            className="bg-slate-900 text-white py-24 px-6"
        >
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-5xl font-bold text-center">
                        Research
                    </h2>

                    <p className="text-center text-gray-400 mt-5 max-w-3xl mx-auto">
                        Research work presented at an international conference,
                        highlighting the application of mathematical concepts
                        in neural network optimization.
                    </p>
                </motion.div>

                <motion.div
                    whileHover={{ y: -8 }}
                    className="mt-16 bg-slate-800 border border-slate-700 rounded-3xl p-10 shadow-xl hover:border-cyan-500/40 transition-all"
                >
                    <div className="flex items-center gap-5">
                        <div className="bg-cyan-500/10 p-5 rounded-2xl">
                            <FaBookOpen className="text-5xl text-cyan-400" />
                        </div>

                        <div>
                            <h3 className="text-3xl font-bold">
                                Matrix Applications in Neural Networks
                            </h3>

                            <p className="text-cyan-400 mt-2">
                                ICAMSET 2024 • Dhanalakshmi Srinivasan University
                            </p>
                        </div>
                    </div>

                    <p className="text-gray-400 leading-8 mt-8">
                        Presented an analysis of how eigendecomposition and
                        matrix rank govern gradient-flow convergence in deep
                        learning architectures to an audience of 200+ delegates
                        at ICAMSET 2024.
                    </p>

                    <div className="mt-10 bg-slate-900 border border-slate-700 rounded-2xl p-6 flex items-center justify-between flex-wrap gap-5">
                        <div className="flex items-center gap-4">
                            <FaFilePdf className="text-red-500 text-4xl" />

                            <div>
                                <h4 className="font-semibold text-lg">
                                    Research Certificate
                                </h4>

                                <p className="text-gray-400 text-sm">
                                    PDF Document
                                </p>
                            </div>
                        </div>

                        <a
                            href="/research-certificate.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 mt-8 border border-cyan-400 px-7 py-3 rounded-xl hover:bg-cyan-500 hover:text-black transition duration-300"
                        >
                            <FaFilePdf />
                            View Certificate
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

export default Research;
