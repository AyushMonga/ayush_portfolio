import { motion } from 'framer-motion';

const About = () => {
  return (
    <section className="py-20 px-6 bg-[#0f0f23] text-[#e2e8f0]">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl font-bold mb-12 text-center"
        >
          About Me
        </motion.h2>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-center max-w-3xl mx-auto"
        >
          <p className="text-lg leading-relaxed mb-6">
            I'm Ayush Monga, a Cyber Security and Digital Forensics enthusiast with a passion for building secure, scalable, and intelligent digital solutions. Currently pursuing my B.Tech in Computer Science at VIT, I combine my interests in cybersecurity, full-stack development, and problem-solving to create impactful projects.
          </p>
          <p className="text-lg leading-relaxed">
            From analyzing real-world malware samples to developing AI-powered platforms and disaster-response systems, I enjoy working at the intersection of technology and security. I thrive in collaborative environments, continuously learn new tools and frameworks, and believe in writing clean, secure, and efficient code that makes a difference.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
