import { AiOutlineDoubleLeft, AiOutlineDoubleRight } from "react-icons/ai";
import "./Layout.css";
import Menu from "./Menu";

// Desktop sidebar only. Open/closed state lives in App so the page
// content can shift by the matching width.
const Layout = ({ toggle, onToggle }) => {
  return (
    <aside className={toggle ? "sidebar sidebar-toggle" : "sidebar"}>
      <div className="sidebar-toggle-icons">
        <p onClick={onToggle}>
          {toggle ? (
            <AiOutlineDoubleLeft size={30} />
          ) : (
            <AiOutlineDoubleRight size={30} />
          )}
        </p>
      </div>
      <Menu toggle={toggle} />
    </aside>
  );
};

export default Layout;
