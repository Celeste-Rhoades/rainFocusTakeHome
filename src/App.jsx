import SideBar from "./components/SideBar";
import SideNav from "./components/SideNav";
import MainContent from "./components/MainContent";
import "./App.scss";

const App = () => {
  return (
    <div className="app">
      <SideBar />
      <SideNav />
      <MainContent />
    </div>
  );
};

export default App;
