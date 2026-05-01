import { motion } from 'framer-motion';
import { Trophy, Star, Shield, ArrowRight, Award, GitMerge } from 'lucide-react';
import SectionHeading from './SectionHeading';

const achievements = [
  {
    title: "Specialist on Codeforces",
    desc: "Max Rating 1599",
    icon: <Trophy className="text-primary" size={24} />,
    color: "primary",
    link: "https://codeforces.com/profile/VinCode"
  },
  {
    title: "4-Star on CodeChef",
    desc: "Max Rating 1874 · Global Rank 42 (Starters 157 Div 3)",
    icon: <Star className="text-yellow-500" size={24} />,
    color: "yellow-500",
    link: "https://www.codechef.com/users/vinayak_84a"
  },
  {
    title: "Knight on LeetCode",
    desc: "Max Rating 1845",
    icon: <Shield className="text-primary" size={24} />,
    color: "primary",
    link: "https://leetcode.com/u/vinXgod/"
  },
  {
    title: "ICPC Kanpur Regionals",
    desc: "Rank List 2023/24",
    icon: <Award className="text-yellow-500" size={24} />,
    color: "yellow-500",
    link: "https://kanpur.indiaicpc.in/Rank_List.pdf"
  },
  {
    title: "Meta Hacker Cup 2025",
    desc: "Certificate of Participation",
    icon: <Award className="text-primary" size={24} />,
    color: "primary",
    link: "https://www.facebook.com/codingcompetitions/hacker-cup/2025/certificate/842632318048694"
  },
  {
    title: "Hacktoberfest Contributor",
    desc: "Holopin Badges",
    icon: <GitMerge className="text-yellow-500" size={24} />,
    color: "yellow-500",
    link: "https://www.holopin.io/@vinayakchaurasia007#badges"
  }
];

const Achievements = () => {
  return (
    <section id="achievements" className="py-20">
      <SectionHeading 
        number="05" 
        title="Achievements" 
        subtitle="Numbers, ranks and badges I've earned along the way."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {achievements.map((achievement, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="card-glow bg-card border border-border rounded-xl p-6 flex flex-col group relative overflow-hidden"
          >
            {/* Background glow effect based on icon color */}
            <div className={`absolute -right-12 -top-12 w-32 h-32 bg-${achievement.color}/10 rounded-full blur-2xl group-hover:bg-${achievement.color}/20 transition-colors`}></div>
            
            <div className={`w-12 h-12 rounded-lg bg-background border border-border flex items-center justify-center mb-6 z-10`}>
              {achievement.icon}
            </div>
            
            <h3 className="text-lg font-bold text-white mb-2 z-10">{achievement.title}</h3>
            <p className="text-sm text-gray-400 mb-6 flex-grow z-10">{achievement.desc}</p>
            
            <a 
              href={achievement.link}
              className={`text-xs font-bold tracking-wider uppercase flex items-center gap-2 mt-auto z-10 ${achievement.color === 'primary' ? 'text-primary' : 'text-yellow-500'}`}
            >
              VIEW PROFILE <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Achievements;
