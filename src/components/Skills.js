import { motion } from 'framer-motion';
import { FaCode, FaServer, FaDatabase, FaShieldAlt } from 'react-icons/fa';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Programming',
      icon: <FaCode className="text-[#00d4ff] text-3xl mb-4" />,
      skills: ['C', 'C++']
    },
    {
      title: 'Web Development',
      icon: <FaServer className="text-[#00d4ff] text-3xl mb-4" />,
      skills: ['React.js', 'Node.js', 'Express.js']
    },
    {
      title: 'Databases',
      icon: <FaDatabase className="text-[#00d4ff] text-3xl mb-4" />,
      skills: ['MySQL', 'MongoDB']
    },
    {
      title: 'Cybersecurity',
      icon: <FaShieldAlt className="text-[#00d4ff] text-3xl mb-4" />,
      skills: ['Security tools', 'Frameworks', 'Malware Analysis']
    }
  ];

  return (
    <section className="py-20 px-6 bg-[#0f0f23] text-[#e2e8f0]">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl font-bold mb-12 text-center"
        >
          Technical Skills
        </motion.h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="bg-[#0f0f23] rounded-lg p-6 text-center hover:shadow-lg hover:shadow-[#00d4ff]/20 transition duration-300"
            >
              {category.icon}
              <h3 className="text-xl font-semibold mb-4">{category.title}</h3>
              <div className="space-y-2">
                {category.skills.map((skill, i) => (
                  <span key={i} className="block bg-[#00d4ff]/10 text-[#00d4ff] px-3 py-1 rounded text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
