import React from 'react';
import { motion } from 'framer-motion';
import { FaLightbulb, FaRocket, FaUsers } from 'react-icons/fa';

const About = () => {
  const stats = [
    { label: 'Projects Completed', value: '150+', icon: '🚀' },
    { label: 'Happy Clients', value: '80+', icon: '😊' },
    { label: 'Team Members', value: '25+', icon: '👥' },
    { label: 'Years Experience', value: '4+', icon: '⏳' },
  ];

  const values = [
    {
      icon: <FaLightbulb className="text-3xl text-blue-400" />,
      title: 'Innovation',
      description: 'Pushing boundaries with cutting-edge technology'
    },
    {
      icon: <FaRocket className="text-3xl text-purple-400" />,
      title: 'Excellence',
      description: 'Delivering quality beyond expectations'
    },
    {
      icon: <FaUsers className="text-3xl text-cyan-400" />,
      title: 'Collaboration',
      description: 'Partnering for mutual success'
    },
  ];

  return (
    <section id="about" className="py-20 bg-linear-to-br from-[#10101b] via-[#0a0a0f] to-[#10101b] border-t border-gray-800">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">
            About <span className="gradient-text">Sammunat LLC</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            We are a forward-thinking technology company dedicated to transforming businesses through innovative digital solutions.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-bold mb-6">
              Driving Digital Transformation
            </h3>
            <p className="text-gray-300 mb-6">
              Founded in 2020, Sammunat LLC has been at the forefront of digital innovation, helping businesses of all sizes navigate the complexities of modern technology.
            </p>
            <p className="text-gray-300 mb-6">
              Our team of expert developers, designers, and consultants work together to create solutions that not only meet but exceed our clients' expectations.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span className="text-gray-300">Custom software development</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <span className="text-gray-300">Strategic business consulting</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-cyan-500 rounded-full"></div>
                <span className="text-gray-300">Cloud infrastructure solutions</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-6"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                className="bg-gray-800/50 p-6 rounded-xl border border-gray-700 text-center card-hover"
              >
                <div className="text-4xl mb-2">{stat.icon}</div>
                <div className="text-3xl font-bold gradient-text mb-2">{stat.value}</div>
                <div className="text-gray-400">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
              viewport={{ once: true }}
              className="bg-gray-800/30 p-8 rounded-xl border border-gray-700 card-hover"
            >
              <div className="mb-4">{value.icon}</div>
              <h4 className="text-xl font-bold mb-3">{value.title}</h4>
              <p className="text-gray-400">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;