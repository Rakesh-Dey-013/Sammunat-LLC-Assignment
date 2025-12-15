import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaCode, 
  FaMobileAlt, 
  FaPalette, 
  FaCloud, 
  FaChartLine,
  FaArrowRight 
} from 'react-icons/fa';

const Services = () => {
  const services = [
    {
      icon: <FaCode className="text-4xl" />,
      title: 'Web Development',
      description: 'Custom web applications built with modern frameworks like React, Vue, and Next.js for optimal performance and scalability.',
      gradient: 'from-blue-500 to-cyan-500',
      features: ['React/Next.js', 'Node.js', 'Responsive Design']
    },
    {
      icon: <FaMobileAlt className="text-4xl" />,
      title: 'Mobile App Development',
      description: 'Native and cross-platform mobile applications for iOS and Android using React Native and Flutter.',
      gradient: 'from-purple-500 to-pink-500',
      features: ['React Native', 'Flutter', 'iOS & Android']
    },
    {
      icon: <FaPalette className="text-4xl" />,
      title: 'UI/UX Design',
      description: 'User-centered design solutions that enhance user experience and drive engagement.',
      gradient: 'from-green-500 to-emerald-500',
      features: ['Figma/Adobe XD', 'User Research', 'Prototyping']
    },
    {
      icon: <FaCloud className="text-4xl" />,
      title: 'Cloud Solutions',
      description: 'Scalable cloud infrastructure setup and management on AWS, Azure, and Google Cloud.',
      gradient: 'from-orange-500 to-red-500',
      features: ['AWS/Azure', 'DevOps', 'Scalability']
    },
    {
      icon: <FaChartLine className="text-4xl" />,
      title: 'Business Consulting',
      description: 'Strategic guidance to optimize processes, improve efficiency, and drive business growth.',
      gradient: 'from-indigo-500 to-blue-500',
      features: ['Strategy', 'Optimization', 'Growth']
    },
  ];

  return (
    <section id="services" className="py-20 bg-gray-900 bg-linear-to-br from-[#0a0a0f] via-[#10101b] to-[#0a0a0f] border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">
            Our <span className="gradient-text">Services</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Comprehensive solutions tailored to meet your business needs and drive digital transformation.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="group bg-gray-800/30 p-8 rounded-xl border border-gray-700 hover:border-transparent transition-all duration-300 hover:shadow-2xl relative overflow-hidden"
            >
              {/* Gradient Background Effect */}
              <div className={`absolute inset-0 bg-linear-to-br ${service.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
              
              {/* Icon */}
              <div className={`mb-6 inline-flex p-3 rounded-lg bg-linear-to-br ${service.gradient}`}>
                <div className="text-white">
                  {service.icon}
                </div>
              </div>
              
              {/* Title & Description */}
              <h3 className="text-xl font-bold mb-3">{service.title}</h3>
              <p className="text-gray-400 mb-6">{service.description}</p>
              
              {/* Features */}
              <div className="mb-6">
                {service.features.map((feature, i) => (
                  <span 
                    key={i}
                    className="inline-block bg-gray-800/50 text-gray-300 text-sm px-3 py-1 rounded-full mr-2 mb-2"
                  >
                    {feature}
                  </span>
                ))}
              </div>
              
              {/* Learn More Button */}
              <button className="flex items-center gap-2 text-blue-400 hover:text-blue-300 font-medium transition-colors">
                Learn More <FaArrowRight />
              </button>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <div className="bg-linear-to-r from-blue-900/10 to-purple-900/10 border border-blue-700/30 rounded-2xl p-12">
            <h3 className="text-3xl font-bold mb-4">
              Need a Custom Solution?
            </h3>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Let's discuss how we can build a tailored solution that perfectly fits your business requirements.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-linear-to-r from-blue-600/70 to-purple-600/70 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300"
            >
              Get a Free Consultation
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;