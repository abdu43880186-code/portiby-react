import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate form submission
    alert("Thank you for your message! I will get back to you soon.");
    e.target.reset();
  };

  return (
    <motion.div 
      className="container contact-section"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <h2 className="section-title">Get In Touch</h2>
      <p className="text-secondary mb-8">
        Have a project in mind or just want to say hi? Feel free to reach out!
      </p>

      <div className="contact-container">
        <div className="contact-info">
          <div className="contact-item">
            <div className="contact-icon"><Phone size={24} /></div>
            <span>+251 943 880 186</span>
          </div>
          <div className="contact-item">
            <div className="contact-icon"><Mail size={24} /></div>
            <a href="mailto:abdu438801@gmail.com">abdu438801@gmail.com</a>
          </div>
          <div className="contact-item">
            <div className="contact-icon"><Send size={24} /></div>
            <a href="https://t.me/Abdu0943" target="_blank" rel="noopener noreferrer">@Abdu0943 (Telegram)</a>
          </div>
          <div className="contact-item">
            <div className="contact-icon"><MapPin size={24} /></div>
            <span>Arba Minch, Ethiopia</span>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name" className="form-label">Name</label>
            <input type="text" id="name" className="form-input" placeholder="Your Name" required />
          </div>
          <div className="form-group">
            <label htmlFor="email" className="form-label">Email</label>
            <input type="email" id="email" className="form-input" placeholder="your@email.com" required />
          </div>
          <div className="form-group">
            <label htmlFor="message" className="form-label">Message</label>
            <textarea id="message" className="form-textarea" placeholder="How can I help you?" required></textarea>
          </div>
          <button type="submit" className="btn btn-primary">
            Send Message <Send size={18} />
          </button>
        </form>
      </div>
    </motion.div>
  );
};

export default Contact;
