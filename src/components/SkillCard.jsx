import './SkillCard.css';

const SkillCard = ({ name, icon, level }) => {
  return (
    <div className="skill-card">
      <div className="skill-header">
        {icon && <div className="skill-icon">{icon}</div>}
        <h3 className="skill-name">{name}</h3>
      </div>
      <div className="skill-progress-container">
        <div 
          className="skill-progress-bar" 
          style={{ width: `${level}%` }}
        />
      </div>
      <span className="skill-level-text">{level}%</span>
    </div>
  );
};

export default SkillCard;
