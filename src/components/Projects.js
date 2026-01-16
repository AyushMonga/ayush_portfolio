import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const Projects = () => {
  const projects = [
    {
      title: 'Malware Analysis',
      description: 'Static & dynamic malware analysis, reverse engineering, forensic reporting',
      tech: ['Wireshark', 'PEStudio', 'x64dbg', 'Ghidra', 'Radare2', 'VirtualBox'],
      github: '#',
      demo: '#'
    },
    {
      title: 'CodeMate',
      description: 'AI-powered ticketing platform using Gemini API for intelligent query assignment',
      tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
      github: '#',
      demo: '#'
    },
    {
      title: 'AidLinker',
      description: 'Disaster relief coordination platform with geolocation-based volunteer matching',
      tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
      github: '#',
      demo: '#'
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
          Projects
        </motion.h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="bg-[#0f0f23] rounded-lg p-6 hover:shadow-lg hover:shadow-[#00d4ff]/20 transition duration-300"
            >
              <h3 className="text-2xl font-semibold mb-4 text-[#00d4ff]">{project.title}</h3>
              <p className="text-[#a0aec0] mb-4">{project.description}</p>
              <div className="mb-4">
                <h4 className="text-sm font-medium mb-2">Tech Stack:</h4>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="bg-[#00d4ff]/10 text-[#00d4ff] px-2 py-1 rounded text-sm">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex gap-4">
                <a href={project.github} className="text-[#00d4ff] hover:text-[#0099cc] transition">
                  <FaGithub size={20} />
                </a>
                <a href={project.demo} className="text-[#00d4ff] hover:text-[#0099cc] transition">
                  <FaExternalLinkAlt size={20} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
