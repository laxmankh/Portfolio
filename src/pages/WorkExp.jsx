import React from "react";
import { SiReact } from "react-icons/si";
import { MdWork } from "react-icons/md";
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";
import "react-vertical-timeline-component/style.min.css";
import "./WorkExp.css";
const WorkExp = () => {
  return (
    <>
      <div className="work" id="work">
        <div className="container work-exp">
          <h2 className="col-12 mt-3 mb-1 text-center text-uppercase">
            Work Experience
          </h2>
          <hr />
          <VerticalTimeline lineColor="#1e1e2c">
            <VerticalTimelineElement
              className="vertical-timeline-element--work"
              contentStyle={{ background: "white", color: "#1e1e2c" }}
              contentArrowStyle={{
                borderRight: "7px solid  white",
              }}
              date="Aug 2025 - Present"
              iconStyle={{ background: "#138781", color: "#fff" }}
              icon={<MdWork />}
            >
              <h3 className="vertical-timeline-element-title">
                Associate Software Engineer
              </h3>
              <h4 className="vertical-timeline-element-subtitle">
                Coditation, Pune
              </h4>
              <ul className="work-points">
                <li>
                  Develop and maintain Python backend services and RESTful APIs
                  using FastAPI, contributing to scalable applications in the
                  Logistics and Transportation domain.
                </li>
                <li>Build React dashboards that show KPIs and data analysis.</li>
                <li>
                  Automate KPI calculations and data processing workflows using
                  Python, SQL, and AWS services, reducing manual effort and
                  improving efficiency.
                </li>
                <li>
                  Use AWS services including S3, Glue, Athena, Lambda, Step
                  Functions, and EC2 for data processing and workflow
                  automation.
                </li>
                <li>
                  Manage data querying, storage, and validation using SQL and
                  MongoDB across application and analytical workflows.
                </li>
                <li>
                  Collaborate with Data Science and Data Engineering teams on
                  data analysis, processing logic, and validation.
                </li>
              </ul>
            </VerticalTimelineElement>
            <VerticalTimelineElement
              className="vertical-timeline-element--work"
              contentStyle={{ background: "white", color: "#1e1e2c" }}
              contentArrowStyle={{
                borderRight: "7px solid  white",
              }}
              date="Jan 2025 - Jul 2025"
              iconStyle={{ background: "#138781", color: "#fff" }}
              icon={<MdWork />}
            >
              <h3 className="vertical-timeline-element-title">
                Software Engineering Intern
              </h3>
              <h4 className="vertical-timeline-element-subtitle">
                Coditation, Pune
              </h4>
              <ul className="work-points">
                <li>
                  Built backend services and RESTful APIs using Python and
                  Node.js.
                </li>
                <li>
                  Designed and managed database schemas in PostgreSQL and
                  MongoDB.
                </li>
                <li>
                  Developed a dynamic React.js and Node.js dashboard to manage
                  and visualize application data.
                </li>
              </ul>
            </VerticalTimelineElement>
            <VerticalTimelineElement
              className="vertical-timeline-element--work"
              contentStyle={{ background: "white", color: "#1e1e2c" }}
              contentArrowStyle={{
                borderRight: "7px solid  white",
              }}
              date="May 2024- July 2022"
              iconStyle={{ background: "#1e1e2c", color: "#fff" }}
              icon={<SiReact />}
            >
              <h3 className="vertical-timeline-element-title">
                React JS Developer
              </h3>
              <h4 className="vertical-timeline-element-subtitle">
                Celebal Summer Internship
              </h4>
              <p>
                In the first phase of the internship, I learned the basics of
                React JS and developed practice projects. Weekly tasks and
                assignments reinforced my understanding and ensured continuous
                learning and development.
              </p>
            </VerticalTimelineElement>
            <VerticalTimelineElement
              className="vertical-timeline-element--work"
              contentStyle={{ background: "white", color: "#1e1e2c" }}
              contentArrowStyle={{
                borderRight: "7px solid  white",
              }}
              date="April 2023- May 2023"
              iconStyle={{ background: "#1e1e2c", color: "#fff" }}
              icon={<SiReact />}
            >
              <h3 className="vertical-timeline-element-title">Web Developer</h3>
              <h4 className="vertical-timeline-element-subtitle">
                The Sparks Foundation
              </h4>
              <p>
                Achieved 60% growth in web development skills.Developed an
                Banking System Application using web development skills .
              </p>
            </VerticalTimelineElement>
            {/* <VerticalTimelineElement
              className="vertical-timeline-element--work"
              contentStyle={{ background: "white", color: "#1e1e2c" }}
              contentArrowStyle={{
                borderRight: "7px solid  white",
              }}
              date="2018 - 2020"
              iconStyle={{ background: "#1e1e2c", color: "#fff" }}
              icon={<SiReact />}
            >
              <h3 className="vertical-timeline-element-title">
                Full Stack Developer
              </h3>
              <h4 className="vertical-timeline-element-subtitle">
                xyz, pvt ltd
              </h4>
              <p>
                Creative Direction, User Experience, Visual Design, Project
                Management, Team Leading
              </p>
            </VerticalTimelineElement> */}
          </VerticalTimeline>
        </div>
      </div>
    </>
  );
};

export default WorkExp;
