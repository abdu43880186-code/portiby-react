import { Github, Linkedin, Mail, Twitter } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-content">
        <p className="footer-text">
          &copy; {currentYear} Abdurahman Tise Bedaso. All rights reserved.
        </p>
        <div className="footer-socials">
          <a href="https://github.com/Abdu0943" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="GitHub">
            <Github size={20} />
          </a>
          <a href="https://linkedin.com/in/yourprofile" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="LinkedIn">
            <Linkedin size={20} />
          </a>
          <a href="mailto:abdu438801@gmail.com" className="social-link" aria-label="Email">
            <Mail size={20} />
          </a>
          {/* Add Telegram if icon available or use Generic */}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
