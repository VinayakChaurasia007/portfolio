import { motion } from 'framer-motion';
import { Mail, MapPin, Send } from 'lucide-react';
import { FaLinkedin, FaGithub } from 'react-icons/fa';
import SectionHeading from './SectionHeading';

const Contact = () => {
  return (
    <section id="contact" className="py-20 mb-12">
      <SectionHeading 
        number="06" 
        title="Get In Touch" 
        subtitle="Looking for new opportunities. My inbox is always open."
      />

      <div className="flex flex-col md:flex-row gap-12">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="md:w-1/3 space-y-6"
        >
          <p className="text-gray-400">
            Whether you have a question, a project idea, or just want to say hi, I'll try my best to get back to you!
          </p>
          
          <div className="space-y-4 pt-4">
            <div className="flex items-center gap-4 text-gray-300">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <Mail size={18} />
              </div>
              <a href="mailto:vinayakchaurasia641@gmail.com" className="hover:text-primary transition-colors">
                vinayakchaurasia641@gmail.com
              </a>
            </div>
            <div className="flex items-center gap-4 text-gray-300">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <MapPin size={18} />
              </div>
              <span>Lucknow, India</span>
            </div>
          </div>
          
          <div className="flex gap-4 pt-4">
            <a href="https://github.com/VinayakChaurasia007" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center text-gray-400 hover:text-white hover:border-primary/50 transition-colors">
              <FaGithub size={20} />
            </a>
            <a href="https://www.linkedin.com/in/vinayak-chaurasia-511298280/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center text-gray-400 hover:text-[#0a66c2] hover:border-[#0a66c2]/50 transition-colors">
              <FaLinkedin size={20} />
            </a>
          </div>
        </motion.div>

        <motion.form 
          action="https://formsubmit.co/3d85de6b078e31d0790616b1e52a5e2a"
          method="POST"
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="md:w-2/3 space-y-4 card-glow bg-card border border-border p-6 rounded-xl"
        >
          <input type="hidden" name="_subject" value="New Portfolio Contact Form Submission!" />
          <input type="hidden" name="_template" value="table" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="name" className="text-sm text-gray-400 font-medium">Name</label>
              <input 
                type="text" 
                id="name"
                name="name"
                required
                className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all"
                placeholder="name"
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="email" className="text-sm text-gray-400 font-medium">Email</label>
              <input 
                type="email" 
                id="email" 
                name="email"
                required
                className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all"
                placeholder="name@example.com"
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <label htmlFor="subject" className="text-sm text-gray-400 font-medium">Subject</label>
            <input 
              type="text" 
              id="subject" 
              name="subject"
              required
              className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all"
              placeholder="Project Inquiry"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="message" className="text-sm text-gray-400 font-medium">Message</label>
            <textarea 
              id="message"
              name="message"
              rows={4}
              required
              className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all resize-none"
              placeholder="Hello Vinayak, I would like to talk about..."
            ></textarea>
          </div>
          <button 
            type="submit"
            className="w-full py-3 mt-2 bg-primary text-background font-bold rounded-lg flex items-center justify-center gap-2 hover:bg-primary-dark transition-colors"
          >
            <Send size={18} /> Send Message
          </button>
        </motion.form>
      </div>

      <div className="mt-32 border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between text-sm text-gray-500 font-fira-code">
        <div>Designed & Built by Vinayak Chaurasia</div>
        <div className="mt-2 md:mt-0">© {new Date().getFullYear()} All Rights Reserved</div>
      </div>
    </section>
  );
};

export default Contact;
