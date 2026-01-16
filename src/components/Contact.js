import { motion } from 'framer-motion';
import { FaEnvelope, FaPhone, FaLinkedin, FaGithub } from 'react-icons/fa';

const Contact = () => {
  const contactInfo = [
    {
      icon: <FaEnvelope className="text-[#00d4ff] text-2xl" />,
      label: 'Email',
      value: 'ayushmonga854@gmail.com',
      link: 'mailto:ayushmonga854@gmail.com'
    },
    {
      icon: <FaPhone className="text-[#00d4ff] text-2xl" />,
      label: 'Phone',
      value: '+91 9755544336',
      link: 'tel:+919755544336'
    },
    {
      icon: <FaLinkedin className="text-[#00d4ff] text-2xl" />,
      label: 'LinkedIn',
      value: 'Ayush Monga',
      link: 'https://www.linkedin.com/in/ayush-monga/'
    },
    {
      icon: <FaGithub className="text-[#00d4ff] text-2xl" />,
      label: 'GitHub',
      value: 'ayushmonga',
      link: 'https://github.com/AyushMonga'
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
          Get In Touch
        </motion.h2>
        <div className="grid md:grid-cols-2 gap-8">
          {contactInfo.map((contact, index) => (
            <motion.a
              key={index}
              href={contact.link}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="bg-[#1a1a2e] rounded-lg p-6 hover:shadow-lg hover:shadow-[#00d4ff]/20 transition duration-300 flex items-center gap-4"
            >
              {contact.icon}
              <div>
                <h3 className="text-lg font-semibold">{contact.label}</h3>
                <p className="text-[#a0aec0]">{contact.value}</p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Contact;
