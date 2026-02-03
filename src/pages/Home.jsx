import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Download } from 'lucide-react';
import profileImg from '../assets/profile.png';
import './Home.css';

const Home = () => {
  return (
    <div className="container home-section">
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="hero-content"
      >
        <span className="greeting">Hi, my name is</span>
        <h1 className="name">Abdurahman Tise Bedaso.</h1>
        <h2 className="role">
          I build things for the web.
        </h2>
        <p className="bio">
          I am a third-year Computer Science student at Arba Minch University. 
          I specialized in building exceptional digital experiences, with a focus on 
          accessible, human-centered products.
        </p>
        
        <div className="cta-buttons">
          <Link to="/projects" className="btn btn-primary">
            Check out my work <ArrowRight size={20} />
          </Link>
          <a href="/resume.pdf" className="btn btn-outline" download>
            Resume <Download size={20} />
          </a>
        </div>
      </motion.div>

      <motion.div 
        className="hero-image-container"
        initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 0.6, delay: 0.2, type: "spring" }}
      >
        <img src={profileImg} alt="Abdurahman Tise Bedaso" className="hero-image" />
      </motion.div>
    </div>
  );
};

export default Home;
