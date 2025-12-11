import React from "react";
import "./Skills.css";
import UIDesign from "../../assets/ui-design.png";
import WebDesign from "../../assets/website-design.png";
import AppDesign from "../../assets/app-design.png";

const Skills = () => {
  return (
    <div>
      <section id="skills">
        <span className="skillTitle">What I do</span>
        <span className="skillDesc">
          As front-end developer builds user interfaces using HTML, CSS, and
          JavaScript. They create responsive designs with tools like Flexbox,
          Grid, and media queries. Frameworks like React or Vue help build
          dynamic and scalable web apps. Strong debugging, performance
          optimization, and browser compatibility.
        </span>
        <div className="skillBars">
          <div className="skillBar">
            <img src={UIDesign} alt="UIDesign" className="skillBarImg" />
            <div className="div skillBarText">
              <h2>UI/UX</h2>
              <p>This is the demo text,you can write your own content here.</p>
            </div>
          </div>
          <div className="skillBar">
            <img src={WebDesign} alt="WebDesign" className="skillBarImg" />
            <div className="div skillBarText">
              <h2>Website Design</h2>
              <p>
                This demo text can be changed while making the production ready
                website.
              </p>
            </div>
          </div>
          <div className="skillBar">
            <img src={AppDesign} alt="AppDesign" className="skillBarImg" />
            <div className="div skillBarText">
              <h2>App Design</h2>
              <p>You can write text related to mobile app development.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Skills;
