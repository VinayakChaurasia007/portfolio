import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap } from 'lucide-react';
import SectionHeading from './SectionHeading';

const experiences = [
  {
    date: "Aug 2024 - Present",
    title: "Senior Member - Competitive Programming Wing",
    company: "Axios, IIIT Lucknow",
    points: [
      "Mentor juniors on DSA, problem-solving patterns and contest strategy.",
      "Curate problem-sets and organize on-campus competitive programming contests."
    ]
  },
  {
    date: "Aug 2024 - Present",
    title: "Senior Member - Web Development Wing",
    company: "Axios, IIIT Lucknow",
    points: [
      "Host hands-on workshops on modern full-stack web development.",
      "Drive community events to foster collaboration and engagement."
    ]
  }
];

const education = [
  {
    date: "Aug 2023 - May 2027",
    school: "Indian Institute of Information Technology, Lucknow",
    degree: "B.Tech, Computer Science & Engineering",
    score: "GPA: 8.62 / 10"
  },
  {
    date: "2022 - 2023",
    school: "Mercy Memorial School, Kanpur",
    degree: "ISC (Class 12) · ICSE (Class 10)",
    score: "ISC: 97.25% · ICSE: 98.40%"
  }
];

const Experience = () => {
  return (
    <section id="experience" className="py-20">
      <SectionHeading 
        number="04" 
        title="Experience & Education" 
        subtitle="Where I've been learning, building and giving back."
      />

      <div className="flex flex-col lg:flex-row gap-12 lg:gap-8">
        <div className="lg:w-1/2">
          <div className="flex items-center gap-3 mb-8">
            <Briefcase className="text-primary" size={24} />
            <h3 className="text-xl font-bold text-white">Experience</h3>
          </div>
          
          <div className="space-y-8 relative before:absolute before:inset-0 before:ml-2 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent">
            {experiences.map((exp, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative flex items-start gap-6 group"
              >
                <div className="absolute left-0 mt-1.5 w-4 h-4 rounded-full bg-background border-2 border-primary z-10 group-hover:bg-primary transition-colors"></div>
                <div className="ml-8 card-glow bg-card border border-border rounded-xl p-6 w-full">
                  <div className="text-sm font-fira-code text-gray-500 mb-2">{exp.date}</div>
                  <h4 className="text-lg font-bold text-white">{exp.title}</h4>
                  <div className="text-primary text-sm font-medium mb-4">{exp.company}</div>
                  <ul className="space-y-2">
                    {exp.points.map((point, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-gray-400">
                        <span className="text-primary mt-1 flex-shrink-0">▸</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="lg:w-1/2">
          <div className="flex items-center gap-3 mb-8">
            <GraduationCap className="text-yellow-500" size={24} />
            <h3 className="text-xl font-bold text-white">Education</h3>
          </div>
          
          <div className="space-y-8 relative before:absolute before:inset-0 before:ml-2 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent">
            {education.map((edu, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative flex items-start gap-6 group"
              >
                <div className="absolute left-0 mt-1.5 w-4 h-4 rounded-full bg-background border-2 border-yellow-500 z-10 group-hover:bg-yellow-500 transition-colors"></div>
                <div className="ml-8 card-glow bg-card border border-border rounded-xl p-6 w-full">
                  <div className="text-sm font-fira-code text-gray-500 mb-2">{edu.date}</div>
                  <h4 className="text-lg font-bold text-white">{edu.school}</h4>
                  <div className="text-gray-300 text-sm mb-3">{edu.degree}</div>
                  <div className="text-yellow-500 text-sm font-fira-code font-medium">{edu.score}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
