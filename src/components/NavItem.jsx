import { useId } from "react";
import "./NavItem.scss";

const NavItem = ({
  label,
  isActive,
  subItems,
  href,
  onSelect,
  activeSubItem,
  onSubSelect,
}) => {
  const submenuId = useId();
  return (
    <li>
      <a
        href={href}
        className={`nav-item ${isActive ? "nav-item--active" : ""}`}
        aria-current={isActive && !activeSubItem ? "page" : undefined}
        onClick={onSelect}
        aria-expanded={subItems ? isActive : undefined}
        aria-controls={subItems ? submenuId : undefined}
      >
        <span className="nav-item-circle" />
        <span className="nav-item-label">{label}</span>
      </a>
      {subItems && isActive && (
        <ul className="nav-sub-items" id={submenuId}>
          {subItems.map(subItem => (
            <li key={subItem.href}>
              <a
                href={subItem.href}
                className={`nav-sub-item ${subItem.href === activeSubItem ? "nav-sub-item--active" : ""}`}
                aria-current={
                  subItem.href === activeSubItem ? "page" : undefined
                }
                onClick={() => onSubSelect(subItem.href)}
              >
                {subItem.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
};

export default NavItem;
