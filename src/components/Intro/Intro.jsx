import React from "react";
import "./Intro.css";
import bg from "../../assets/image1.png";
import { Link } from "react-scroll";
import btnImg from "../../assets/hireme.png";

const Intro = () => {
  return (
    <section id="intro">
      <div className="introContent">
        <span className="hello">Hello,</span>
        <span className="introText">
          I'm<span className="introName"> Komal</span>
          <br />
          Front-end Developer
        </span>
        <p className="introPara">
          I am skilled Front-end developer with experience in creating <br />
          visually appealing and user friendly websites.
        </p>
        <Link>
          <button className="btn">
            <img src={btnImg} alt="" className="btnImg" />
            Hire me
          </button>
        </Link>
      </div>
      <img src={bg} alt="profile" className="bg" />
    </section>
  );
};

export default Intro;
{
  /* <section className="contactPage">
        <div id="clients">
          <h1 className="contactPageTitle">My Clients</h1>
          <p className="clientDesc">
            I have had the opportunity to work with a diverse group of
            companies.Some of the notable companies I have worked with includes.
          </p>

          <div className="clientImgs">
            <img src={Walmart} alt="" className="clientImg" />
            <img src={Adobe} alt="" className="clientImg" />
            <img src={Microsoft} alt="" className="clientImg" />
            <img src={Facebook} alt="" className="clientImg" />
          </div>
        </div>
        <div id="contact">
          <h1 className="contactPageTitle">Contact Me</h1>
          <span className="contactDesc">
            Please fill out the form to discuss any work oppourtunities.
          </span>
          <form className="contactForm">
            <input type="text" className="name" placeholder="Your Name" />
            <input type="email" className="email" placeholder="Your Email" />
            <textarea
              className="msg"
              name="message"
              rows="s"
              placeholder="Your Message"
            ></textarea>
          </form>
        </div>
      </section> */
}
