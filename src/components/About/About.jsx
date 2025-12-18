import React from "react";
import "./About.css";
import theme_pattern from "../../assets/theme_pattern.svg";
import photo from "../../assets/abhiprofile2.jpg";

const About = () => {
  return (
    <div className="about" id="about">
      <div className="about-title">
        <h1> About Me </h1>
        <img src={theme_pattern} alt="" />
      </div>
      <div className="about-sections">
        <div className="about-left">
          <img src={photo} alt="" />
        </div>
        <div className="about-right">
          <div className="about-para">
            <p>
              I am a driven Full Stack Developer based in India, passionate
              about building dynamic and responsive web applications from the
              ground up.
            </p>
            <p>
              I am proficient in core development technologies like HTML, CSS,
              JavaScript, Node, and React. My skills are grounded in practical
              application, demonstrated by the small projects I've completed.
            </p>
          </div>
          <div className="about-skills">
            <div className="about-skill">
              {" "}
              <p> HTML & CSS </p> <hr style={{ width: "60%" }} />{" "}
            </div>
            <div className="about-skill">
              {" "}
              <p> JavaScript </p> <hr style={{ width: "50%" }} />{" "}
            </div>
            <div className="about-skill">
              {" "}
              <p> React JS </p> <hr style={{ width: "70%" }} />{" "}
            </div>
            <div className="about-skill">
              {" "}
              <p> Node JS</p> <hr style={{ width: "60%" }} />{" "}
            </div>
          </div>
          <div className="about-achievements">
            <div className="about-achievement">
              <h1>800+ </h1>
              <p> DSA PROBLEMS SOLVED </p>
            </div>
            <hr />
            <div className="about-achievement">
              <h1> NIT RKL </h1>
              <p> ACADEMIC FOUNDATION </p>
            </div>   <hr />
            <div className="about-achievement">
              <h1>10+ </h1>
              <p>  SMALL PROJECTS </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
