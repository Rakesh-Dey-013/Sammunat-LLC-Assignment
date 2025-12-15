import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaFacebook, 
  FaTwitter, 
  FaLinkedin, 
  FaInstagram,
  FaGithub,
  FaArrowUp
} from 'react-icons/fa';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const footerLinks = {
    Company: ['About Us', 'Careers', 'Press', 'Blog'],
    Services: ['Web Development', 'Mobile Apps', 'UI/UX Design', 'Cloud Solutions', 'Consulting'],
    Resources: ['Documentation', 'Tutorials', 'Case Studies', 'Support']
  };

  const socialLinks = [
    // { icon: <FaFacebook />, label: 'Facebook', href: '#' },
    // { icon: <FaTwitter />, label: 'Twitter', href: '#' },
    { icon: <FaLinkedin />, label: 'LinkedIn', href: 'https://www.linkedin.com/in/rakeshdey007/' },
    // { icon: <FaInstagram />, label: 'Instagram', href: '#' },
    { icon: <FaGithub />, label: 'GitHub', href: 'https://github.com/Rakesh-Dey-013' },
  ];

  return (
    <footer className="bg-gray-900 border-t border-gray-800 bg-linear-to-br from-[#0a0a0f] via-[#10101b] to-[#0a0a0f]">
      {/* Scroll to top button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 z-40 w-12 h-12 rounded-full bg-linear-to-r from-blue-600 to-purple-600 flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow"
        aria-label="Scroll to top"
      >
        <FaArrowUp className="text-white" />
      </motion.button>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <span className="text-2xl font-bold gradient-text">
                Sammunat LLC
              </span>
            </div>
            <p className="text-gray-400 mb-6 max-w-md">
              Transforming businesses through innovative software solutions and strategic consulting. We help companies achieve digital excellence.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  whileHover={{ y: -3 }}
                  href={social.href}
                  className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:text-white hover:bg-linear-to-r hover:from-blue-600 hover:to-purple-600 transition-all duration-300"
                  aria-label={social.label}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Footer Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-lg font-bold mb-4">{category}</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-gray-400 hover:text-white hover:pl-2 transition-all duration-300"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-gray-400 text-sm">
              © {new Date().getFullYear()} Sammunat LLC. All rights reserved.
            </div>
            
            <div className="flex items-center gap-6 text-sm text-gray-400">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-8 text-center text-gray-500 text-sm">
          <p>Sammunat LLC is a registered technology consulting firm. All trademarks are property of their respective owners.</p>
          <p className="mt-2">Made by Rakesh with ❤️ for businesses worldwide.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;