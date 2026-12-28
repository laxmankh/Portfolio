import React from "react";
import "./Tech.css";
import RubberBand from "react-reveal/RubberBand";
import Fade from "react-reveal/Fade";
import { TechCategories, TechstackList } from "../utils/TechstackList";
const Tech = () => {
  return (
    <>
      <div className="container techstack" id="techstack">
        <RubberBand>
          <h2 className="col-12 mt-3 mb-1 text-center text-uppercase">
            Technologies stack
          </h2>
          <hr />
          <p className="pb-3 text-center">
            👉 including programming languages, frameworks, databases, cloud
            services, tools, and core skills
          </p>
        </RubberBand>
        {TechCategories.map((category) => (
          <div key={category} className="tech-group">
            <h4 className="tech-group-title">{category}</h4>
            <div className="row">
              {TechstackList.filter((tech) => tech.category === category).map(
                (tech) => (
                  <div key={tech._id} className="col-6 col-md-4 col-xl-3">
                    <Fade left>
                      <div className="card m-2">
                        <div className="card-content">
                          <div className="card-body">
                            <div className="media d-flex justify-content-center">
                              <div className="alig-self-center">
                                <tech.icon className="tech-icon" />
                              </div>
                              <div className="media-body">
                                <h5>{tech.name}</h5>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Fade>
                  </div>
                )
              )}
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default Tech;
