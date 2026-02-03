import { motion } from 'framer-motion';
import ProjectCard from '../components/ProjectCard';
import './Projects.css';

const Projects = () => {
  const projects = [
    {
      title: "Student Management System",
      description: "A comprehensive system built with Java and Database to manage student records, grades, and attendance efficienty.",
      tags: ["Java", "MySQL", "Swing", "OOP"],
      githubLink: "https://github.com/Abdu0943",
      liveLink: null
    },
    {
      title: "Portfolio Website",
      description: "A modern, advanced personal portfolio built with React and Framer Motion to showcase my skills and projects.",
      tags: ["React", "CSS3", "Framer Motion", "Vite"],
      githubLink: "https://github.com/Abdu0943",
      liveLink: "#"
    },
    {
      title: "Data Structures Visualizer",
      description: "An interactive tool to visualize common data structures and algorithms like specific sorting algorithms and trees.",
      tags: ["JavaScript", "HTML5", "CSS3", "Algorithms"],
      githubLink: "https://github.com/Abdu0943",
      liveLink: null
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <motion.div 
      className="container projects-section"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <h2 className="section-title">My Projects</h2>
      <div className="projects-grid">
        {projects.map((project) => (
          <motion.div key={project.title} variants={itemVariants}>
            <ProjectCard 
              title={project.title}
              description={project.description}
              tags={project.tags}
              githubLink={project.githubLink}
              liveLink={project.liveLink}
            />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default Projects;
