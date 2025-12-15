import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaQuoteLeft, 
  FaStar, 
  FaChevronLeft, 
  FaChevronRight,
  FaLinkedin,
  FaTwitter
} from 'react-icons/fa';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      role: 'CEO, TechVision Inc.',
      content: 'Sammunat LLC transformed our digital infrastructure. Their team delivered a scalable solution that increased our operational efficiency by 40%. Truly exceptional work!',
      rating: 5,
      image: 'https://img.freepik.com/free-photo/business-woman-posing-street_23-2148213537.jpg?semt=ais_hybrid&w=740&q=80',
      companyLogo: '🅰️'
    },
    {
      id: 2,
      name: 'Michael Chen',
      role: 'CTO, InnovateCorp',
      content: 'The mobile application developed by Sammunat has received rave reviews from our users. Their attention to detail and commitment to quality is unmatched.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w-300',
      companyLogo: '🅱️'
    },
    {
      id: 3,
      name: 'Emma Rodriguez',
      role: 'Product Manager, GrowthLabs',
      content: 'Working with Sammunat was a game-changer for our business. Their strategic insights combined with technical expertise delivered results beyond expectations.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=300',
      companyLogo: '🅲️'
    },
    {
      id: 4,
      name: 'David Kim',
      role: 'Director, Global Solutions',
      content: 'Exceptional service from start to finish. The cloud migration was seamless, and their support team is always available when we need them.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300',
      companyLogo: '🅳️'
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const nextSlide = () => {
    setDirection(1);
    setCurrentIndex((prevIndex) => 
      prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevSlide = () => {
    setDirection(-1);
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    );
  };

  return (
    <section id="testimonials" className="py-20 bg-gray-900 bg-linear-to-br from-[#0a0a0f] via-[#10101b] to-[#0a0a0f] border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">
            What Our <span className="gradient-text">Clients Say</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Hear from businesses that have transformed their operations with our solutions.
          </p>
        </motion.div>


        {/* All Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              className="bg-gray-800/30 p-6 rounded-xl border border-gray-700 hover:border-blue-500/50 transition-all duration-300"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-linear-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white overflow-hidden">
                  {/* {testimonial.companyLogo} */}
                  <img src={testimonial.image} alt="" className='w-full h-full'/>
                </div>
                <div>
                  <h4 className="font-bold">{testimonial.name}</h4>
                  <p className="text-sm text-gray-400">{testimonial.role}</p>
                </div>
              </div>
              
              <div className="flex gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} className="text-yellow-500 text-sm" />
                ))}
              </div>
              
              <p className="text-gray-300 text-sm">
                "{testimonial.content.substring(0, 120)}..."
              </p>
              
              <div className="flex gap-2 mt-4">
                <button className="p-2 rounded-full bg-gray-700 hover:bg-blue-600 transition-colors">
                  <FaLinkedin className="text-sm" />
                </button>
                <button className="p-2 rounded-full bg-gray-700 hover:bg-blue-400 transition-colors">
                  <FaTwitter className="text-sm" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <h3 className="text-2xl font-bold mb-8">Trusted By Industry Leaders</h3>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 text-gray-400">
            <div className="text-2xl font-bold">Google</div>
            <div className="text-2xl font-bold">Microsoft</div>
            <div className="text-2xl font-bold">Amazon</div>
            <div className="text-2xl font-bold">IBM</div>
            <div className="text-2xl font-bold">Salesforce</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;