import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import SectionHeading from './SectionHeading';

const About = () => {
  const highlights = [
    "B.Tech in Computer Science at IIIT Lucknow (2023-2027) - GPA 8.82/10",
    "Senior Member, Competitive Programming & Web Development Wings at Axios",
    "Mentor students, organize technical events and host workshops",
    "Solved 900+ problems · 80+ contests across major CP platforms"
  ];

  return (
    <section id="about" className="py-20">
      <SectionHeading number="01" title="About Me" />
      
      <div className="flex flex-col lg:flex-row gap-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="lg:w-1/2 space-y-6 text-gray-300 leading-relaxed"
        >
          <p>
            Hello! I'm <span className="text-primary font-medium">Vinayak</span> - a software engineer who loves turning ideas into clean, fast and reliable products. I'm currently pursuing my B.Tech in Computer Science at the <strong className="text-white font-medium">Indian Institute of Information Technology, Lucknow</strong>, maintaining a GPA of <span className="text-primary font-fira-code">8.82 / 10</span>.
          </p>
          <p>
            I serve as a Senior Member of the <span className="text-primary font-medium">Competitive Programming</span> and <span className="text-primary font-medium">Web Development</span> wings at Axios, where I mentor juniors, host workshops, and organize technical events on campus.
          </p>
          <p>
            Outside of building things, you'll find me grinding contests - I've solved <span className="text-primary font-fira-code">900+</span> problems and participated in <span className="text-primary font-fira-code">80+</span> competitions across major platforms.
          </p>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
            {highlights.map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-gray-400">
                <CheckCircle2 size={16} className="text-primary mt-1 flex-shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="lg:w-1/2"
        >
          <div className="card-glow bg-[#0d1117] border border-border rounded-xl overflow-hidden font-fira-code text-sm">
            <div className="bg-[#161b22] px-4 py-2 border-b border-border flex items-center gap-2">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
              </div>
              <span className="text-gray-500 text-xs ml-2">~/about.json</span>
            </div>
            <div className="p-6 text-gray-300 overflow-x-auto">
              <pre className="!bg-transparent !p-0 !m-0">
<code className="language-json text-[#e6edf3]">
{`{
  "name": "Vinayak Chaurasia",
  "role": "Software Engineer",
  "focus": ["Full-Stack", "Algorithms"],
  "learning": "System Design",
  "education": {
    "school": "IIIT Lucknow",
    "degree": "B.Tech CSE",
    "gpa": 8.62
  },
  "contact": "vinayakchaurasia641@gmail.com"
}`}
</code>
              </pre>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
