import { motion } from 'framer-motion';
import { FaCertificate } from 'react-icons/fa';

const Certifications = () => {
  const certifications = [
    {
      title: 'Certified Ethical Hacker (EC-Council)',
      issuer: 'EC-Council',
      year: '2025',
      link: 'https://drive.google.com/file/d/1NvzFhXYH5E7ILmWgTkffahDbKT3lqsA5/view?usp=sharing'
    },
    {
      title: 'Oracle Cloud Infrastructure 2025 Certified Generative AI Professional',
      issuer: 'Oracle',
      year: '2025',
      link: 'https://www.linkedin.com/in/ayush-monga/details/certifications/1762604942629/single-media-viewer/?profileId=ACoAAD4LmREBSY63dHIxJpSV-IBfJGHf45hszX8'
    },
    {
      title: 'Oracle Certified Java Foundation Associate',
      issuer: 'Oracle',
      year: '2025',
      link: 'https://www.linkedin.com/in/ayush-monga/details/certifications/1762604495077/single-media-viewer/?profileId=ACoAAD4LmREBSY63dHIxJpSV-IBfJGHf45hszX8'
    },
    {
      title: 'Cyber Security Analyst',
      issuer: 'IBM',
      year: '2025',
      link: 'https://www.linkedin.com/in/ayush-monga/details/certifications/1762605299356/single-media-viewer/?profileId=ACoAAD4LmREBSY63dHIxJpSV-IBfJGHf45hszX8' 
    },
    {
      title: 'Cyber Defense Engineering Using Python',
      issuer: 'Cybervidyapeeth Foundation',
      year: '2023',
      link: 'https://drive.google.com/file/d/11cXR88KKtJE9jR75RHbjA-PsyMohVFMj/view'
    }
  ];

  return (
    <section className="py-20 px-6 bg-[#0f0f23] text-[#e2e8f0]">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl font-bold mb-12 text-center"
        >
          Certifications
        </motion.h2>
        <div className="grid md:grid-cols-2 gap-8">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="bg-[#1a1a2e] rounded-lg p-6 text-center hover:shadow-lg hover:shadow-[#00d4ff]/20 transition duration-300"
            >
              <a href={cert.link} target="_blank" rel="noopener noreferrer" className="block">
                <FaCertificate className="text-[#00d4ff] text-4xl mx-auto mb-4 hover:text-[#0099cc] transition-colors" />
                <h3 className="text-xl font-semibold mb-2 text-[#00d4ff] hover:text-[#0099cc] transition-colors">{cert.title}</h3>
              </a>
              <p className="text-[#a0aec0]">{cert.issuer}</p>
              <p className="text-sm text-[#a0aec0]">{cert.year}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
