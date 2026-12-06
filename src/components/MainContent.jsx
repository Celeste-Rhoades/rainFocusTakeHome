import "./MainContent.scss";
import eventLogoBig from "../assets/event-logo-big.png";

const MainContent = () => {
  return (
    <main className="main-content">
      <header className="event-header">
        <img
          src={eventLogoBig}
          className="event-header-logo"
          alt="event logo"
        />
        <div className="event-header-text">
          <h1 className="event-header-title">Rainfocus Summit</h1>
          <p className="event-header-details">December 15th</p>
          <p className="event-header-details">Lehi, Utah</p>
          <button className="event-header-button">Edit event</button>
          <section className="setup-intro">
            <h2 className="setup-intro-title">Event setup guide</h2>
            <p className="setup-intro-text">
              See the available list of modules below. We suggest that you start
              with the attendee module.
            </p>
          </section>
        </div>
      </header>
    </main>
  );
};

export default MainContent;
