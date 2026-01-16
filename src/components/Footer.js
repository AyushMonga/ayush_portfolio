import { FaLinkedin, FaGithub, FaEnvelope } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-[#0f0f23] text-[#e2e8f0] py-8 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <div className="flex justify-center gap-6 mb-4">
          <a href="https://www.linkedin.com/in/ayush-monga/" target="_blank" rel="noopener noreferrer" className="text-[#00d4ff] hover:text-[#0099cc] transition">
            <FaLinkedin size={24} />
          </a>
          <a href="https://github.com/AyushMonga" target="_blank" rel="noopener noreferrer" className="text-[#00d4ff] hover:text-[#0099cc] transition">
            <FaGithub size={24} />
          </a>
          <a href="mailto:ayushmonga854@gmail.com" className="text-[#00d4ff] hover:text-[#0099cc] transition">
            <FaEnvelope size={24} />
          </a>
        </div>
        <p className="text-[#a0aec0]">
          © 2024 Ayush Monga. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
