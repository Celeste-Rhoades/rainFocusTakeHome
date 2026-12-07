import "./SideBar.scss";
import rfLogo from "../assets/rf-logo.svg";
import eventLogoSmall from "../assets/event-logo-small.png";

const SideBar = ({ isNavOpen, onMenuClick }) => {
  return (
    <aside className="sidebar">
      <div className="sidebar-logos">
        <button
          type="button"
          className="sidebar-menu-button"
          onClick={onMenuClick}
          aria-expanded={isNavOpen}
          aria-controls="sidenav"
          aria-label={isNavOpen ? "Close menu" : "Open menu"}
        >
          <span className="sidebar-menu-bar" />
          <span className="sidebar-menu-bar" />
          <span className="sidebar-menu-bar" />
        </button>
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
