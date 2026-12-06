import "./SideBar.scss";
import rfLogo from "../assets/rf-logo.svg";
import eventLogoSmall from "../assets/event-logo-small.png";

const SideBar = () => {
  return (
    <aside className="sidebar">
      <div className="sidebar-logos">
        <div className="rf-logo">
          <img src={rfLogo} alt="RainFocus logo" />
        </div>
        <div className="event-logo-small">
          <img src={eventLogoSmall} alt="RainFocus Summit logo" />
        </div>
      </div>
      <div className="nav-user">
        <span className="nav-user-initials">FL</span>
      </div>
    </aside>
  );
};

export default SideBar;
