import { useState } from "react";
import "./SideNav.scss";
import searchIcon from "../assets/search-icon.svg";
import NavItem from "./NavItem";
import { navItems } from "../data/navItems";

const SideNav = ({ isOpen }) => {
  const [activeItem, setActiveItem] = useState("Attendees");
  const [activeSubItem, setActiveSubItem] = useState(null);
  return (
    <nav id="sidenav" className={`sidenav ${isOpen ? "sidenav--open" : ""}`}>
      <p className="sidenav-header">RainFocus Summit</p>
      <p className="sidenav-details">
        Lehi, UT<span aria-hidden="true"> • </span>December 15th
      </p>
      <div className="sidenav-search-container">
        <label className="sidenav-search">
          <img src={searchIcon} alt="" />
          <input
            className="sidenav-search-input"
            type="search"
            placeholder="Search"
            aria-label="Search"
            name="search"
          />
        </label>
      </div>
      <ul className="sidenav-menu">
        {navItems.map(item => (
          <NavItem
            key={item.label}
            label={item.label}
            isActive={item.label === activeItem}
            subItems={item.subItems}
            href={item.href}
            onSelect={() => {
              setActiveItem(item.label);
              setActiveSubItem(null);
            }}
            activeSubItem={activeSubItem}
            onSubSelect={setActiveSubItem}
          />
        ))}
      </ul>
    </nav>
  );
};

export default SideNav;
