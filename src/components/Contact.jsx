import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FaEnvelope, 
  FaPhone, 
  FaMapMarkerAlt, 
  FaPaperPlane,
  FaCheckCircle,
  FaExclamationCircle,
  FaClock,
  FaGlobe
} from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    company: '',
    service: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const services = [
    'Web Development',
    'Mobile App Development',
    'UI/UX Design',
    'Cloud Solutions',
    'Business Consulting',
    'Other'
  ];

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }
    
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({
        name: '',
        email: '',
        message: '',
        company: '',
        service: ''
      });
      setErrors({});
      
      // Reset success message after 5 seconds
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 2000);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const contactInfo = [
    {
      icon: <FaEnvelope className="text-2xl md:text-3xl" />,
      title: 'Email',
      info: 'rakesh.coding.007@gmail.com',
      link: 'mailto:rakesh.coding.007@gmail.com'
    },
    {
      icon: <FaPhone className="text-2xl md:text-3xl" />,
      title: 'Phone',
      info: '+91 7001584784',
      link: 'tel:+91 7001584784'
    },
    {
      icon: <FaMapMarkerAlt className="text-2xl md:text-3xl" />,
      title: 'Location',
      info: 'West Bengal, India',
      link: '#'
    },
    {
      icon: <FaGlobe className="text-2xl md:text-3xl" />,
      title: 'Support',
      info: '24/7 Available',
      link: '#'
    },
  ];

  return (
    <section id="contact" className="py-12 md:py-20 bg-gray-900 bg-linear-to-br from-[#10101b] via-[#0a0a0f] to-[#10101b] border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-3 md:mb-4">
            Get Your <span className="bg-linear-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Free Quote</span>
          </h2>
          <p className="text-base md:text-xl text-gray-400 max-w-3xl mx-auto px-4">
            Ready to transform your business? Let's discuss your project and provide a custom solution.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6 md:gap-12">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: "-50px" }}
            className="lg:col-span-1"
          >
            <div className="bg-gray-800/50 p-6 md:p-8 rounded-xl border border-gray-700 h-full">
              <h3 className="text-xl md:text-2xl font-bold mb-6 md:mb-8">Developer Contact Information</h3>
              
              <div className="grid grid-cols-2 md:grid-cols-1 gap-4 md:gap-6 mb-8">
                {contactInfo.map((item, index) => (
                  <motion.a
                    key={item.title}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    viewport={{ once: true }}
                    href={item.link}
                    className="flex flex-col md:flex-row items-start md:items-center gap-3 md:gap-4 p-3 md:p-4 rounded-lg bg-gray-800/30 hover:bg-gray-800/50 transition-colors group"
                  >
                    <div className="p-2 md:p-3 rounded-full bg-linear-to-r from-blue-600/20 to-purple-600/20 group-hover:from-blue-600/30 group-hover:to-purple-600/30">
                      <div className="text-blue-400">
                        {item.icon}
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-sm md:text-base">{item.title}</div>
                      <div className="text-gray-400 text-xs md:text-sm truncate">{item.info}</div>
                    </div>
                  </motion.a>
                ))}
              </div>
              
              <div className="space-y-3 md:space-y-4 pt-4 md:pt-6 border-t border-gray-700/50">
                <h4 className="font-bold text-sm md:text-base">Business Hours</h4>
                <div className="text-gray-400 space-y-2 text-xs md:text-sm">
                  <div className="flex justify-between items-center">
                    <span className="flex items-center gap-2">
                      <FaClock className="text-blue-400" />
                      <span>Mon - Fri</span>
                    </span>
                    <span>9AM - 6PM</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Saturday</span>
                    <span>10AM - 4PM</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Sunday</span>
                    <span className="text-blue-400">Emergency</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: "-50px" }}
            className="lg:col-span-2"
          >
            <div className="bg-gray-800/50 p-6 md:p-8 rounded-xl border border-gray-700">
              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8 md:py-12"
                >
                  <FaCheckCircle className="text-5xl md:text-6xl text-green-500 mx-auto mb-4 md:mb-6" />
                  <h3 className="text-xl md:text-2xl font-bold mb-3 md:mb-4">Thank You!</h3>
                  <p className="text-gray-300 mb-6 md:mb-8 text-sm md:text-base px-4">
                    Your message has been received. We'll get back to you within 24 hours.
                  </p>
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsSubmitted(false)}
                    className="px-6 py-3 border-2 border-blue-500 text-blue-300 text-sm md:text-base rounded-lg hover:bg-blue-500/10 transition-colors"
                  >
                    Send Another Message
                  </motion.button>
                </motion.div>
              ) : (
                <>
                  <h3 className="text-xl md:text-2xl font-bold mb-6">Send us a Message</h3>
                  <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Full Name <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          className={`w-full px-4 py-3 rounded-lg bg-gray-800 border ${
                            errors.name ? 'border-red-500' : 'border-gray-700'
                          } focus:border-blue-500 focus:outline-none transition-colors text-sm md:text-base`}
                          placeholder="John Doe"
                        />
                        {errors.name && (
                          <div className="flex items-center gap-2 mt-2 text-red-500 text-xs md:text-sm">
                            <FaExclamationCircle />
                            <span>{errors.name}</span>
                          </div>
                        )}
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Email Address <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          className={`w-full px-4 py-3 rounded-lg bg-gray-800 border ${
                            errors.email ? 'border-red-500' : 'border-gray-700'
                          } focus:border-blue-500 focus:outline-none transition-colors text-sm md:text-base`}
                          placeholder="john@example.com"
                        />
                        {errors.email && (
                          <div className="flex items-center gap-2 mt-2 text-red-500 text-xs md:text-sm">
                            <FaExclamationCircle />
                            <span>{errors.email}</span>
                          </div>
                        )}
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Company (Optional)
                        </label>
                        <input
                          type="text"
                          name="company"
                          value={formData.company}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 focus:border-blue-500 focus:outline-none transition-colors text-sm md:text-base"
                          placeholder="Your Company"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Service Interested In
                        </label>
                        <select
                          name="service"
                          value={formData.service}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 focus:border-blue-500 focus:outline-none transition-colors text-sm md:text-base appearance-none"
                        >
                          <option value="">Select a service</option>
                          {services.map((service) => (
                            <option key={service} value={service}>
                              {service}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Project Details <span className="text-red-500">*</span>
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows="5"
                        className={`w-full px-4 py-3 rounded-lg bg-gray-800 border ${
                          errors.message ? 'border-red-500' : 'border-gray-700'
                        } focus:border-blue-500 focus:outline-none transition-colors text-sm md:text-base resize-none`}
                        placeholder="Tell us about your project requirements, timeline, and budget..."
                      />
                      {errors.message && (
                        <div className="flex items-center gap-2 mt-2 text-red-500 text-xs md:text-sm">
                          <FaExclamationCircle />
                          <span>{errors.message}</span>
                        </div>
                      )}
                      <div className="text-right mt-2">
                        <span className="text-xs text-gray-500">
                          {formData.message.length}/1000 characters
                        </span>
                      </div>
                    </div>
                    
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      disabled={isSubmitting}
                      className={`w-full py-3 md:py-4 rounded-lg font-semibold flex items-center justify-center gap-3 text-sm md:text-base ${
                        isSubmitting 
                          ? 'bg-gray-700 cursor-not-allowed' 
                          : 'bg-linear-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700'
                      } transition-all duration-300 shadow-lg hover:shadow-xl`}
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 md:w-5 md:h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          Processing...
                        </>
                      ) : (
                        <>
                          Send Message <FaPaperPlane />
                        </>
                      )}
                    </motion.button>
                  </form>
                  
                  <p className="text-gray-500 text-xs md:text-sm mt-4 md:mt-6 text-center">
                    By submitting this form, you agree to our privacy policy. We'll never share your information.
                  </p>
                </>
              )}
            </div>
          </motion.div>
        </div>

        {/* Additional Contact Info for Mobile */}
        <div className="mt-8 md:hidden">
          <div className="bg-gray-800/30 p-6 rounded-xl border border-gray-700">
            <h4 className="text-lg font-bold mb-4 text-center">Quick Connect</h4>
            <div className="flex flex-wrap justify-center gap-4">
              <a 
                href="mailto:rakesh.coding.007@gmail.com" 
                className="flex items-center gap-2 px-4 py-2 bg-blue-600/20 text-blue-400 rounded-lg hover:bg-blue-600/30 transition-colors"
              >
                <FaEnvelope /> Email Us
              </a>
              <a 
                href="tel:+91 7001584784" 
                className="flex items-center gap-2 px-4 py-2 bg-purple-600/20 text-purple-400 rounded-lg hover:bg-purple-600/30 transition-colors"
              >
                <FaPhone /> Call Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;