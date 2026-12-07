import { useState } from "react";
import SideBar from "./components/SideBar";
import SideNav from "./components/SideNav";
import MainContent from "./components/MainContent";
import "./App.scss";

const App = () => {
  const [isNavOpen, setIsNavOpen] = useState(false);
  return (
    <div className="app">
      <SideBar
        isNavOpen={isNavOpen}
        onMenuClick={() => setIsNavOpen(!isNavOpen)}
      />
      <SideNav isOpen={isNavOpen} />
      {isNavOpen && (
        <div
          className="nav-backdrop"
          onClick={() => setIsNavOpen(false)}
          aria-hidden="true"
        />
      )}
      <MainContent />
    </div>
  );
};

export default App;
