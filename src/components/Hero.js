import { motion } from 'framer-motion';
import { FaDownload, FaEnvelope } from 'react-icons/fa';

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0f0f23] to-[#1a1a2e] text-[#e2e8f0]">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-center"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mb-8"
        >
          <img
            src="https://media.licdn.com/dms/image/v2/D4D03AQEHWh6SG5rFOw/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1700162906877?e=1770249600&v=beta&t=Rw4bf2cliwLjRoJQbrIJJFHPc77kuz2q58hwhf0lI3g"
            alt="Ayush Monga"
            className="w-32 h-32 md:w-40 md:h-40 rounded-full mx-auto border-4 border-[#00d4ff] shadow-lg shadow-[#00d4ff]/20"
          />
        </motion.div>
        <h1 className="text-5xl md:text-6xl font-bold mb-4">Ayush Monga</h1>
        <p className="text-xl md:text-2xl mb-8">Software Engineer / Cyber Security & Digital Forensics Enthusiast</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="https://drive.google.com/file/d/1hQ30MXX_9ZDN42iT7hET9RtizY6dLSny/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="bg-[#00d4ff] text-[#0f0f23] px-6 py-3 rounded-lg hover:bg-[#0099cc] transition duration-300 flex items-center gap-2 inline-flex">
            <FaDownload /> Download Resume
          </a>
          <button className="border border-[#00d4ff] text-[#00d4ff] px-6 py-3 rounded-lg hover:bg-[#00d4ff] hover:text-[#0f0f23] transition duration-300 flex items-center gap-2">
            <FaEnvelope /> Contact Me
          </button>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
