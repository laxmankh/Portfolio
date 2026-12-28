import React from "react";
import "./About.css";
import Jump from "react-reveal/Jump";
import Spin from "react-reveal/Spin";
import myimages from "../../public/images/About_Me.jpg";
const About = () => {
  return (
    <>
      <div className="about" id="about">
        <div className="row">
          <div className="col-12 col-lg-6 about-img">
            <Jump>
              <img src={myimages} alt="profile_pic" />
            </Jump>
          </div>
          <div className="col-12 col-lg-6 about-content">
            <Jump>
              <h1>About me</h1>
              <div className="about-text">
                <h5>
                I'm an Associate Software Engineer at Coditation, Pune, with around 2 years of experience, including my internship. I have experience in Python development, SQL, AWS, and data analytics. I enjoy building full-stack applications, working with large datasets, and developing data-driven solutions to solve real-world problems.


                </h5>
                <h5>
                  I&apos;ve worked on projects across the Logistics,
                  Transportation, and Energy domains, where I have handled
                  large datasets, built data processing workflows, and
                  developed data-driven solutions.
                </h5>
                <h5>
                  I&apos;m passionate about solving real-world problems through
                  technology, continuously improving my technical skills, and
                  building scalable and efficient solutions. I enjoy exploring
                  new technologies, particularly in Data Engineering,
                  Analytics, and AI-driven applications.
                </h5>
              </div>
            </Jump>
          </div>
        </div>
      </div>
    </>
  );
};

export default About;
