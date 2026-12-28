import { useState } from "react";
import Layout from "./components/Layout";
import MobileNav from "./components/MobileNav";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Education from "./pages/Education";
import Projects from "./pages/Projects";
import Tech from "./pages/Tech";
import WorkExp from "./pages/WorkExp";
import ScrollToTop from "react-scroll-to-top";
import Tada from "react-reveal/Tada";

function App() {
  // Sidebar starts open on large screens, collapsed on small laptops/tablets.
  const [sidebarOpen, setSidebarOpen] = useState(
    () => window.innerWidth >= 992
  );

  return (
    <>
      <MobileNav />
      <Layout toggle={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />

      {/* All page content is shifted by exactly the sidebar width (see index.css) */}
      <main
        className={`main-content ${
          sidebarOpen ? "sidebar-open" : "sidebar-closed"
        }`}
      >
        <Home />
        <div className="container">
          <About />
          <Education />
          <Tech />
          <Projects />
          <WorkExp />
          <Contact />
        </div>
        <Tada>
          <div className="footer py-3">
            <h4 className="text-center">Made By 😍 Laxman 2024</h4>
          </div>
        </Tada>
      </main>

      <ScrollToTop
        smooth
        color="#f29f67"
        style={{ backgroundColor: "#1e1e2c", borderRadius: "80px" }}
      />
    </>
  );
}

export default App;
