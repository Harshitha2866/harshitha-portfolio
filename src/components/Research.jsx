
import { motion } from "framer-motion";
import { FaBookOpen, FaFilePdf } from "react-icons/fa";

function Research() {
    return (
        <section
            id="research"
            className="bg-[#E2DFDA] text-[#393936] py-24 px-6"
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
                        Research & Publications
                    </p>

                    <h2 className="text-4xl md:text-5xl font-bold text-center mt-4">
                        My <span className="text-[#A18C94]">Research</span>
                    </h2>

                    <p className="text-center text-[#706D68] mt-6 max-w-3xl mx-auto leading-8">
                        Research work presented at an international conference,
                        highlighting the application of mathematical concepts
                        in neural network optimization.
                    </p>
                </motion.div>

                {/* Research Card */}

                <motion.div
                    initial={{ opacity: 0, y: 35 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    whileHover={{ y: -4 }}
                    className="mt-16 bg-[#F0EEEA] border border-[#D8D4CE] rounded-2xl p-8 md:p-10 hover:border-[#A18C94]/60 hover:shadow-lg hover:shadow-[#393936]/5 transition-all duration-300"
                >

                    {/* Research Title */}

                    <div className="flex flex-col sm:flex-row items-start gap-6">

                        <div className="bg-[#E5DFE0] p-5 rounded-xl shrink-0">
                            <FaBookOpen className="text-3xl text-[#8E7982]" />
                        </div>

                        <div>
                            <h3 className="text-2xl md:text-3xl font-bold text-[#393936]">
                                Matrix Applications in Neural Networks
                            </h3>

                            <p className="text-[#8E7982] mt-3 leading-7 font-medium">
                                ICAMSET 2024 · Dhanalakshmi Srinivasan University
                            </p>

                            <p className="text-[#706D68] text-sm mt-2">
                                Paper Presentation · December 2024
                            </p>
                        </div>

                    </div>

                    {/* Research Description */}

                    <p className="text-[#625F59] leading-8 mt-8">
                        Presented an analysis of how eigendecomposition and
                        matrix rank govern gradient-flow convergence in deep
                        learning architectures to an audience of 200+ delegates
                        at ICAMSET 2024.
                    </p>

                    {/* Certificate */}

                    <div className="mt-10 bg-[#E9E7E3] border border-[#D8D4CE] rounded-xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">

                        <div className="flex items-center gap-4">

                            <div className="w-14 h-14 rounded-xl bg-[#E5DFE0] flex items-center justify-center shrink-0">
                                <FaFilePdf className="text-2xl text-[#8E7982]" />
                            </div>

                            <div>
                                <h4 className="font-semibold text-lg text-[#393936]">
                                    Research Certificate
                                </h4>

                                <p className="text-[#706D68] text-sm mt-1">
                                    PDF Document
                                </p>
                            </div>

                        </div>

                        <a
                            href="/research-certificate.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 bg-[#A18C94] text-white px-7 py-3 rounded-lg hover:bg-[#8E7982] transition duration-300 font-medium"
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
