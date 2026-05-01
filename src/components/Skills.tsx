import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Blocks, Database, Wrench } from 'lucide-react';
import SectionHeading from './SectionHeading';

const skillCategories = [
  {
    title: "Languages",
    icon: <Code2 className="text-primary" size={24} />,
    skills: ["C", "C++", "Java", "Python", "JavaScript"]
  },
  {
    title: "Frameworks & Libraries",
    icon: <Blocks className="text-primary" size={24} />,
    skills: ["Spring Boot", "React.js", "Node.js", "Vite", "Tailwind CSS", "Flask"]
  },
  {
    title: "Databases & Cloud",
    icon: <Database className="text-primary" size={24} />,
    skills: ["MySQL", "PostgreSQL", "MongoDB", "AWS", "Render"]
  },
  {
    title: "Tools & Tech",
    icon: <Wrench className="text-primary" size={24} />,
    skills: ["Git", "REST APIs", "Docker", "YOLOv4", "OpenCV"]
  }
];

const allSkills = [
  "React.js", "Spring Boot", "Node.js", "PostgreSQL", "MongoDB", "AWS", "Docker", "Tailwind", "Vite", "Flask", "REST APIs"
];

const Skills = () => {
  return (
    <section id="skills" className="py-20 relative overflow-hidden">
      <SectionHeading 
        number="02" 
        title="Skills & Stack" 
        subtitle="The languages, frameworks and tools I reach for to ship great software."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
        {skillCategories.map((category, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="card-glow bg-card border border-border rounded-xl p-6 h-full"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-primary/10 rounded-lg">
                {category.icon}
              </div>
              <h3 className="text-lg font-bold text-white">{category.title}</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill, i) => (
                <span 
                  key={i} 
                  className="px-3 py-1 bg-background border border-border rounded text-sm text-gray-300 font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Marquee */}
      <div className="relative flex overflow-x-hidden border-y border-border py-4 bg-card/30">
        <div className="animate-marquee whitespace-nowrap flex items-center gap-8 px-4 font-fira-code text-gray-500">
          {[...allSkills, ...allSkills].map((skill, index) => (
            <span key={index} className="flex items-center gap-2">
              <span className="text-primary/50">//</span> {skill}
            </span>
          ))}
        </div>
        <div className="absolute top-0 animate-marquee2 whitespace-nowrap flex items-center gap-8 px-4 font-fira-code text-gray-500" style={{ left: '100%' }}>
          {[...allSkills, ...allSkills].map((skill, index) => (
            <span key={index} className="flex items-center gap-2">
              <span className="text-primary/50">//</span> {skill}
            </span>
          ))}
        </div>
        
        {/* Gradient fades */}
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none"></div>
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none"></div>
      </div>
    </section>
  );
};

export default Skills;
