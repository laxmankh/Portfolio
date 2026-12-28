import React from "react";
import Typewriter from "typewriter-effect";
import "./Home.css";
import resume from "../../public/images/Laxman_resume.pdf";
import Fade from "react-reveal/Fade";
const Home = () => {
  // const [theme, setTheme] = useTheme();
  // //handle theme
  // const handleTheme = () => {
  //   setTheme((prevState) => (prevState === "light" ? "dark" : "light"));
  // };
  {
    /* <div className="theme-btn" onClick={handleTheme}>
          {" "}
          {theme === "light" ? (
            <BsFillMoonStarsFill size={30} />
          ) : (
            <BsFillSunFill size={30} />
          )}
        </div> */
  }
  return (
    <>
      <div className="Main home-section">
        <div className="container-fluid home-container" id="home">
          <div className="container home-content">
            <Fade right>
              <h1>Hi👋 I'm a</h1>
              <h2>
                <Typewriter
                  options={{
                    strings: [
                      "Laxman Khandagale!",
                      "React Developer",
                      "MERN Stack Developer",
                    ],
                    autoStart: true,
                    loop: true,
                  }}
                />
              </h2>
            </Fade>
            <Fade top>
              <div className="home-button">
                <a
                  className="btn btn-hire"
                  href="https://api.whatsapp.com/send?phone=7666019362"
                  rel="noreferrer"
                  target="_blank"
                >
                  Hire Me
                </a>

                <a
                  style={{ padding: "7px" }}
                  className="btn btn-cv"
                  href={resume}
                  download="Laxman_Khandagale_Resume.pdf"
                >
                  Resume
                </a>
              </div>
            </Fade>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
