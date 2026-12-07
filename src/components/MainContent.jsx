import "./MainContent.scss";
import eventLogoBig from "../assets/event-logo-big.png";
import attendeeIcon from "../assets/attendee-icon.svg";
import plusCircleIcon from "../assets/plus-circle-icon.svg";
import { baseSettings } from "../data/baseSettings";
import WorkflowCard from "./WorkflowCard";
import { registrationWorkflows, portalExperiences } from "../data/workflows";

const MainContent = () => {
  return (
    <main className="main-content">
      <header className="event-header">
        <img src={eventLogoBig} className="event-header-logo" alt="" />
        <div className="event-header-text">
          <h1 className="event-header-title">RainFocus Summit</h1>
          <p className="event-header-details">December 15th</p>
          <p className="event-header-details">Lehi, Utah</p>
        </div>
        <button className="event-header-button" type="button">
          Edit event
        </button>
      </header>
      <section className="setup-intro">
        <h2 className="setup-intro-title">Event setup guide</h2>
        <p className="setup-intro-text">
          See the available list of modules below. We suggest that you start
          with the attendee module.
        </p>
      </section>
      <section className="module">
        <div className="module-header">
          <img src={attendeeIcon} alt="" />
          <h3 className="module-title">Attendee</h3>
        </div>
        <div className="module-step">
          <h4 className="module-step-label">
            <strong>Step 1:</strong> Base settings.
          </h4>
          <dl className="settings-card">
            {baseSettings
              .filter(setting => setting.visible)
              .map(setting => (
                <div className="settings-item" key={setting.id}>
                  <dt className="settings-item-title">{setting.label}</dt>
                  <dd className="settings-item-description">
                    {setting.description}
                  </dd>
                </div>
              ))}
          </dl>
        </div>
        <div className="module-step">
          <h4 className="module-step-label">
            <strong>Step 2:</strong> Build registration workflows.
          </h4>
          <div className="workflow-grid">
            {registrationWorkflows
              .filter(workflow => workflow.visible)
              .map(workflow => (
                <WorkflowCard
                  key={workflow.id}
                  icon={workflow.icon}
                  title={workflow.title}
                  description={workflow.description}
                />
              ))}
            <button type="button" className="workflow-card workflow-card--add">
              <img src={plusCircleIcon} alt="" />
              <span className="workflow-card-add-text">
                Add Registration Workflow
              </span>
            </button>
          </div>
        </div>
        <div className="module-step">
          <h4 className="module-step-label">
            <strong>Step 3:</strong> Design post-registration experiences.
          </h4>
          <div className="workflow-grid">
            {portalExperiences
              .filter(experience => experience.visible)
              .map(experience => (
                <WorkflowCard
                  key={experience.id}
                  icon={experience.icon}
                  title={experience.title}
                  description={experience.description}
                />
              ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default MainContent;
