import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  FaCheckCircle, 
  FaRocket, 
  FaUsers, 
  FaShieldAlt,
  FaInfinity,
  FaHeadset
} from 'react-icons/fa';

const WhyChooseUs = () => {
  const [clientsServed, setClientsServed] = useState(0);
  const [projectsCompleted, setProjectsCompleted] = useState(0);
  const [successRate, setSuccessRate] = useState(0);

  useEffect(() => {
    const animateCounter = (setter, target, duration = 2000) => {
      let start = 0;
      const increment = target / (duration / 16);
      const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
          setter(target);
          clearInterval(timer);
        } else {
          setter(Math.floor(start));
        }
      }, 16);
    };

    animateCounter(setClientsServed, 85, 2000);
    animateCounter(setProjectsCompleted, 150, 2000);
    animateCounter(setSuccessRate, 98, 2000);
  }, []);

  const features = [
    {
      icon: <FaCheckCircle className="text-3xl" />,
      title: 'Proven Expertise',
      description: 'Years of experience delivering successful projects across various industries.',
      color: 'text-green-400',
      bgColor: 'bg-green-400/10'
    },
    {
      icon: <FaRocket className="text-3xl" />,
      title: 'Cutting-edge Technology',
      description: 'We use the latest technologies and frameworks to build future-proof solutions.',
      color: 'text-blue-400',
      bgColor: 'bg-blue-400/10'
    },
    {
      icon: <FaUsers className="text-3xl" />,
      title: 'Dedicated Team',
      description: 'Skilled professionals committed to your project\'s success.',
      color: 'text-purple-400',
      bgColor: 'bg-purple-400/10'
    },
    {
      icon: <FaShieldAlt className="text-3xl" />,
      title: 'Quality Assurance',
      description: 'Rigorous testing ensures reliable and secure applications.',
      color: 'text-yellow-400',
      bgColor: 'bg-yellow-400/10'
    },
    {
      icon: <FaInfinity className="text-3xl" />,
      title: 'Scalable Solutions',
      description: 'Build applications that grow with your business needs.',
      color: 'text-cyan-400',
      bgColor: 'bg-cyan-400/10'
    },
    {
      icon: <FaHeadset className="text-3xl" />,
      title: '24/7 Support',
      description: 'Round-the-clock technical support and maintenance.',
      color: 'text-pink-400',
      bgColor: 'bg-pink-400/10'
    },
  ];

  return (
    <section className="py-20 bg-gray-900 bg-linear-to-br from-[#10101b] via-[#0a0a0f] to-[#10101b] border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">
            Why Choose <span className="gradient-text">Sammunat LLC</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            We combine technical expertise with business acumen to deliver solutions that drive real results.
          </p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {[
            { value: clientsServed, label: 'Clients Served', suffix: '+' },
            { value: projectsCompleted, label: 'Projects Completed', suffix: '+' },
            { value: successRate, label: 'Success Rate', suffix: '%' },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
              viewport={{ once: true }}
              className="bg-gray-800/50 p-8 rounded-xl border border-gray-700 text-center"
            >
              <div className="text-5xl font-bold gradient-text mb-2">
                {stat.value}{stat.suffix}
              </div>
              <div className="text-xl text-gray-300">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              className={`${feature.bgColor} p-8 rounded-xl border border-gray-700/50 card-hover`}
            >
              <div className={`${feature.color} mb-4`}>
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-gray-400">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Process Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <h3 className="text-3xl font-bold text-center mb-12">
            Our <span className="gradient-text">Process</span>
          </h3>
          
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Discovery', desc: 'Understanding your needs' },
              { step: '02', title: 'Planning', desc: 'Strategy & architecture' },
              { step: '03', title: 'Development', desc: 'Building your solution' },
              { step: '04', title: 'Launch', desc: 'Deployment & support' },
            ].map((item, index) => (
              <div key={item.step} className="relative text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-linear-to-r from-blue-700 to-purple-700 flex items-center justify-center text-white font-bold text-xl">
                  {item.step}
                </div>
                <h4 className="text-lg font-bold mb-2">{item.title}</h4>
                <p className="text-gray-400">{item.desc}</p>
                
                {index < 3 && (
                  <div className="hidden md:block absolute top-8 left-3/4 w-full h-0.5 bg-linear-to-r from-blue-600/70 to-purple-600/70"></div>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;