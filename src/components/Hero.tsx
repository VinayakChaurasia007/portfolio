import { motion } from 'framer-motion';
import { ArrowRight, Mail, MapPin } from 'lucide-react';
import { FaLinkedin, FaGithub } from 'react-icons/fa';

const Hero = () => {
  return (
    <section id="about" className="pt-32 md:pt-48 pb-20 md:pb-32 relative">
      <div className="hero-glow"></div>
      
      <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-8">
        <div className="w-full lg:w-3/5 space-y-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-4 text-sm"
          >
            <div className="flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/5 text-primary">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              available for opportunities
            </div>
            <div className="flex items-center gap-1 text-gray-400">
              <MapPin size={14} />
              Lucknow, India
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h1 className="text-gray-400 text-lg mb-2 font-fira-code">Hi, my name is</h1>
            <h2 className="text-5xl md:text-7xl font-bold text-white mb-2 tracking-tight">
              Vinayak Chaurasia
            </h2>
            <h3 className="text-3xl md:text-5xl font-bold text-gray-400">
              I build things for the web<span className="text-primary">.</span>
            </h3>
          </motion.div>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-gray-400 text-lg max-w-xl leading-relaxed"
          >
            Full-Stack Developer, Competitive Programmer and Computer Science undergraduate at <strong className="text-white">IIIT Lucknow</strong>. I enjoy crafting fast, well-engineered products and chasing elegant solutions to hard algorithmic problems.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap items-center gap-4 pt-4"
          >
            <a 
              href="#projects" 
              className="px-6 py-3 rounded bg-primary text-background font-medium flex items-center gap-2 hover:bg-primary-dark transition-colors"
            >
              View My Work <ArrowRight size={18} />
            </a>
            <a 
              href="#contact" 
              className="px-6 py-3 rounded border border-border hover:border-primary/50 text-white font-medium flex items-center gap-2 hover:bg-white/5 transition-colors"
            >
              <Mail size={18} /> Contact Me
            </a>
            <a 
              href="https://github.com/VinayakChaurasia007" 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-6 py-3 rounded border border-border hover:border-primary/50 text-white font-medium flex items-center gap-2 hover:bg-white/5 transition-colors"
            >
              <FaGithub size={18} /> GitHub
            </a>
            <a 
              href="https://www.linkedin.com/in/vinayak-chaurasia-511298280/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-6 py-3 rounded border border-border hover:border-[#0a66c2]/50 text-white font-medium flex items-center gap-2 hover:bg-white/5 transition-colors"
            >
              <FaLinkedin size={18} className="text-[#0a66c2]" /> LinkedIn
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-wrap items-center gap-4 pt-8"
          >
            <div className="card-glow bg-card border border-border rounded-lg p-4 w-32">
              <div className="text-3xl font-bold text-white mb-1">900+</div>
              <div className="text-xs text-gray-400 font-medium uppercase tracking-wider">Problems Solved</div>
            </div>
            <div className="card-glow bg-card border border-border rounded-lg p-4 w-32">
              <div className="text-3xl font-bold text-white mb-1">80+</div>
              <div className="text-xs text-gray-400 font-medium uppercase tracking-wider">Contests</div>
            </div>
            <div className="card-glow bg-card border border-border rounded-lg p-4 w-32">
              <div className="text-3xl font-bold text-white mb-1">8.82/10</div>
              <div className="text-xs text-gray-400 font-medium uppercase tracking-wider">GPA</div>
            </div>
            {/* <div className="card-glow bg-card border border-border rounded-lg p-4 w-32">
              <div className="text-3xl font-bold text-white mb-1">/10</div>
              <div className="text-xs text-gray-400 font-medium uppercase tracking-wider">CGPA SCALE</div>
            </div> */}
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="w-full md:w-2/3 lg:w-2/5 flex justify-center lg:justify-end relative"
        >
          <div className="relative">
            {/* Decorative elements */}
            <div className="absolute -top-6 -right-6 px-3 py-1 bg-card border border-border rounded-full text-xs font-fira-code text-primary z-10 shadow-lg shadow-black/50">
              @IIITL
            </div>
            <div className="absolute -bottom-6 -left-6 px-3 py-1 bg-card border border-border rounded-full text-xs font-fira-code text-gray-300 z-10 shadow-lg shadow-black/50">
              &lt;code & coffee /&gt;
            </div>
            
            {/* Circular background gradient */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary/40 to-primary/5 blur-2xl -m-4"></div>
            
            {/* Image container */}
            <div className="relative w-72 h-72 md:w-80 md:h-80 rounded-full border-2 border-primary/30 p-2 overflow-hidden bg-card/50 backdrop-blur-sm z-0 group">
              <div className="w-full h-full rounded-full overflow-hidden border border-border group-hover:border-primary/50 transition-colors duration-500 relative">
                <img 
                  src="/avatar.png" 
                  alt="Vinayak Chaurasia" 
                  className="w-full h-full object-cover object-center grayscale hover:grayscale-0 transition-all duration-500 scale-100 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-primary/10 mix-blend-overlay group-hover:opacity-0 transition-opacity duration-500"></div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
