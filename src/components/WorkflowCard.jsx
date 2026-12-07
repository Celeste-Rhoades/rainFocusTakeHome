import "./WorkflowCard.scss";

const WorkflowCard = ({ icon, title, description, hidden }) => {
  return (
    <div className="workflow-card" hidden={hidden}>
      <div className="workflow-card-header">
        <img src={icon} alt="" />
        <h5 className="workflow-card-title">{title}</h5>
      </div>
      <p className="workflow-card-description">{description}</p>
    </div>
  );
};

export default WorkflowCard;
