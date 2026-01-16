import { motion } from 'framer-motion';

const Experience = () => {
  const experiences = [
    {
      title: 'Information Security Intern',
      company: 'Maulana Azad National Institute of Technology (MANIT), Bhopal',
      period: 'Dec 2024 – Feb 2025',
      description: [
        'Deployed 20+ cybersecurity tools across 7 security domains',
        'Conducted secure coding & digital forensics workshops (50+ participants)',
        'Improved lab readiness and cybersecurity awareness'
      ]
    }
  ];

  return (
    <section className="py-20 px-6 bg-[#1a1a2e] text-[#e2e8f0]">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl font-bold mb-12 text-center"
        >
          Work Experience
        </motion.h2>
        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="relative"
            >
              <div className="flex items-start">
                <div className="w-4 h-4 bg-[#00d4ff] rounded-full mt-2 mr-6 flex-shrink-0"></div>
                <div className="flex-1">
                  <h3 className="text-2xl font-semibold text-[#00d4ff]">{exp.title}</h3>
                  <p className="text-lg text-[#a0aec0] mb-2">{exp.company}</p>
                  <p className="text-sm text-[#a0aec0] mb-4">{exp.period}</p>
                  <ul className="space-y-2">
                    {exp.description.map((item, i) => (
                      <li key={i} className="flex items-start">
                        <span className="text-[#00d4ff] mr-2">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              {index < experiences.length - 1 && (
                <div className="absolute left-2 top-6 w-0.5 h-full bg-[#00d4ff] opacity-30"></div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
