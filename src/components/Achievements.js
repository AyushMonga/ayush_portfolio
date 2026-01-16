import { motion } from 'framer-motion';
import { FaTrophy, FaUsers, FaAward, FaCodeBranch } from 'react-icons/fa';

const Achievements = () => {
  const achievements = [
    {
      icon: <FaUsers className="text-[#00d4ff] text-3xl mb-4" />,
      title: 'Vice President',
      organization: 'Mozilla Firefox Club – VIT Bhopal'
    },
    {
      icon: <FaTrophy className="text-[#00d4ff] text-3xl mb-4" />,
      title: 'Winner',
      organization: 'Project Expo (Cyber-Physical Systems)'
    },
    {
      icon: <FaCodeBranch className="text-[#00d4ff] text-3xl mb-4" />,
      title: 'Hacktoberfest 2025',
      organization: 'Super Contributor'
    },
    {
      icon: <FaAward className="text-[#00d4ff] text-3xl mb-4" />,
      title: 'SIP 2024',
      organization: 'Cybercrime Research (Bhopal Police)'
    },
    {
      icon: <FaTrophy className="text-[#00d4ff] text-3xl mb-4" />,
      title: 'Cricket Sports Lead',
      organization: 'Inter-college tournaments'
    }
  ];

  return (
    <section className="py-20 px-6 bg-[#1a1a2e] text-[#e2e8f0]">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl font-bold mb-12 text-center"
        >
          Achievements & Leadership
        </motion.h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {achievements.map((achievement, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="bg-[#0f0f23] rounded-lg p-6 text-center hover:shadow-lg hover:shadow-[#00d4ff]/20 transition duration-300"
            >
              {achievement.icon}
              <h3 className="text-xl font-semibold mb-2">{achievement.title}</h3>
              <p className="text-[#a0aec0]">{achievement.organization}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
