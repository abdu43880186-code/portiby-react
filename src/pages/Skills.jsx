import { motion } from 'framer-motion';
import { Code2, Database, Layout, Server, Cpu, Terminal } from 'lucide-react';
import SkillCard from '../components/SkillCard';
import './Skills.css';

const Skills = () => {
  const skillsData = [
    {
      category: "Languages",
      icon: <Terminal size={24} />,
      items: [
        { name: "Advanced Java", level: 90, icon: <Code2 size={20} /> },
        { name: "C++", level: 85, icon: <Code2 size={20} /> },
        { name: "JavaScript", level: 88, icon: <Code2 size={20} /> },
      ]
    },
    {
      category: "Frontend",
      icon: <Layout size={24} />,
      items: [
        { name: "HTML & CSS", level: 95, icon: <Layout size={20} /> },
        { name: "React", level: 85, icon: <Code2 size={20} /> },
        { name: "Tailwind / CSS", level: 90, icon: <Layout size={20} /> },
      ]
    },
    {
      category: "Backend & Systems",
      icon: <Server size={24} />,
      items: [
        { name: "Database Systems", level: 80, icon: <Database size={20} /> },
        { name: "Data Structures", level: 85, icon: <Cpu size={20} /> },
        { name: "Operating Systems", level: 75, icon: <Server size={20} /> },
      ]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <motion.div 
      className="container skills-section"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <h2 className="section-title">My Skills</h2>

      {skillsData.map((category, index) => (
        <div key={index} className="skill-category">
          <h3 className="category-title">
            {category.icon} {category.category}
          </h3>
          <motion.div className="skills-grid" variants={containerVariants}>
            {category.items.map((skill) => (
              <motion.div key={skill.name} variants={itemVariants}>
                <SkillCard 
                  name={skill.name} 
                  level={skill.level} 
                  icon={skill.icon} 
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      ))}
    </motion.div>
  );
};

export default Skills;
