import { motion } from 'framer-motion';
import './About.css';

const About = () => {
  return (
    <motion.div 
      className="container about-section"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <h2 className="section-title">About Me</h2>

      <div className="about-content">
        <div className="about-text">
          <p>
            Hello! My name is Abdurahman Tise Bedaso. I am a motivated third-year Computer Science student 
            at Arba Minch University with a passion for software development and problem-solving.
          </p>
          <p>
            My journey in tech has been driven by a curiosity to understand how things work and a desire 
            to build solutions that make a difference. I have developed a strong foundation in languages 
            like Java, C++, and JavaScript.
          </p>
          <p>
            I enjoy creating modern, responsive web applications using React and exploring the backend 
            with database systems. I am currently looking for opportunities to apply my skills and grow 
            as a developer.
          </p>
        </div>

        <div className="education-column">
          <h3 className="text-xl font-bold mb-4">Education</h3>
          <div className="education-card">
            <div className="edu-school">Arba Minch University</div>
            <div className="edu-degree">Bachelor of Science in Computer Science</div>
            <div className="edu-year">2021 - Present (Third Year)</div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default About;
