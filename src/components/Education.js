import { motion } from 'framer-motion';

const Education = () => {
  return (
    <section className="py-20 px-6 bg-[#1a1a2e] text-[#e2e8f0]">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl font-bold mb-12 text-center"
        >
          Education
        </motion.h2>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-8"
        >
          <div className="border-l-4 border-[#00d4ff] pl-6">
            <h3 className="text-2xl font-semibold text-[#00d4ff] mb-2">B.Tech in CSE (Cyber Security & Digital Forensics)</h3>
            <p className="text-lg text-[#a0aec0] mb-1">VIT, 2022–2026</p>
            <p className="text-lg font-medium">CGPA: 8.99</p>
          </div>
          <div className="border-l-4 border-[#00d4ff] pl-6">
            <h3 className="text-2xl font-semibold text-[#00d4ff] mb-2">Class XII (CBSE)</h3>
            <p className="text-lg font-medium">91%</p>
          </div>
          <div className="border-l-4 border-[#00d4ff] pl-6">
            <h3 className="text-2xl font-semibold text-[#00d4ff] mb-2">Class X (CBSE)</h3>
            <p className="text-lg font-medium">91.2%</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
