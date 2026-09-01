import { motion } from 'framer-motion';
import { Folder, ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import SectionHeading from './SectionHeading';

const projects = [
  {
  title: "SecureVision",
  category: "FULL-STACK / CYBERSECURITY",
  description: "Secure online examination platform with real-time proctoring and multi-layered anti-cheating mechanisms.\n\nBuilt a Node.js + Express backend with a React proctor dashboard and an Electron-based student client. Integrated PostgreSQL with Prisma, Socket.IO for real-time communication, and a Rust security daemon for OS-level monitoring.",
  tags: ["Node.js", "Express", "React", "PostgreSQL", "Prisma", "Electron", "Rust", "Socket.IO"],
  github: "https://github.com/prathamhole14/secureVision",
  link: "https://github.com/prathamhole14/secureVision"
},
  {
    title: "Travelpedia",
    category: "FULL-STACK",
    description: "Full-stack travel planner with secure auth and personalized recommendations.\n\nEngineered a modular Spring Boot backend and a responsive React + Vite frontend. Implemented JWT-based authentication and a core trip-planning feature that delivers personalized itineraries.",
    tags: ["Spring Boot", "React", "Vite", "Tailwind", "PostgreSQL", "AWS"],
    github: "https://github.com/aryamagarwal/TravelPedia",
    link: "https://github.com/aryamagarwal/TravelPedia"
  },
  {
    title: "Intelligent PDF Analysis System",
    category: "ADOBE INDIA HACKATHON 2025",
    description: "Layout-aware PDF pipeline with semantic search across documents.\n\nBuilt a layout-aware PDF processing pipeline using PyMuPDF & rule-based heuristics to extract structured outlines. Added semantic search and ranking with Sentence-Transformers and cosine similarity.",
    tags: ["Python", "PyMuPDF", "spaCy", "Sentence-Transformers", "Scikit-learn", "Docker"],
    github: "https://github.com/VinayakChaurasia007/Adobe8bit",
    link: "https://drive.google.com/file/d/1HQ2DyFg6kG2xyN413E2nBoHsQdutRH8W/view"
  },
  {
    title: "AI-Based Traffic Management System",
    category: "COMPUTER VISION",
    description: "Real-time vehicle detection & adaptive signal timing using YOLOv4.\n\nDesigned an AI-driven traffic system using YOLOv4 + OpenCV for real-time vehicle detection, adaptive signal timing and congestion management. Flask backend serves the model; React frontend visualizes live data.",
    tags: ["Python", "YOLOv4", "OpenCV", "Flask", "React.js", "AWS"],
    github: "https://github.com/VinayakChaurasia007/Traffic-Management-App",
    link: "https://github.com/VinayakChaurasia007/Traffic-Management-App"
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-20">
      <SectionHeading 
        number="03" 
        title="Featured Projects" 
        subtitle="A selection of projects I'm proud of, from full-stack web apps to ML systems."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="card-glow bg-card border border-border rounded-xl p-6 flex flex-col h-full group"
          >
            <div className="flex justify-between items-start mb-6">
              <Folder size={36} strokeWidth={1.5} className="text-primary group-hover:text-primary transition-colors" />
              <div className="flex gap-3 text-gray-400">
                <a href={project.github} className="hover:text-primary transition-colors">
                  <FaGithub size={20} />
                </a>
                <a href={project.link} className="hover:text-primary transition-colors">
                  <ExternalLink size={20} />
                </a>
              </div>
            </div>

            <div className="text-xs font-fira-code text-primary mb-2 uppercase tracking-wider">
              {project.category}
            </div>
            <h3 className="text-xl font-bold text-white mb-4 group-hover:text-primary transition-colors">
              {project.title}
            </h3>
            
            <div className="text-sm text-gray-400 mb-6 flex-grow space-y-3">
              {project.description.split('\n\n').map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-border/50">
              {project.tags.map((tag, i) => (
                <span key={i} className="text-xs font-fira-code text-gray-500 bg-background px-2 py-1 rounded">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mt-12 flex justify-center"
      >
        <a 
          href="https://github.com/VinayakChaurasia007" 
          target="_blank" 
          rel="noopener noreferrer"
          className="px-6 py-3 rounded border border-border hover:border-primary/50 text-white font-medium flex items-center gap-2 hover:bg-white/5 transition-colors"
        >
          <FaGithub size={18} /> View more on GitHub
        </a>
      </motion.div>
    </section>
  );
};

export default Projects;
