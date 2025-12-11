import React from "react";
import "./Contact.css";
import Walmart from "../../assets/Walmart.png";
import Adobe from "../../assets/adobe.png";
import Microsoft from "../../assets/microsoft.png";
import Facebook from "../../assets/facebook.png";
import FacebookIcon from "../../assets/facebook-icon.png";
import TwitterIcon from "../../assets/twitter.png";
import YouTubeIcon from "../../assets/youtube.png";
import InstagramIcon from "../../assets/instagram.png";
const Contact = () => {
  return (
    <div>
      <section id="contactPage">
        <div className="clients">
          <h1 className="contactPageTitle">My Clients</h1>
          <p className="clientDesc">
            I have had the opportunity to work with a diverse group of
            companies.Some of the notable companies I have worked with includes.
          </p>
          {/* <div className="clientImgs">
            <img src={Walmart} alt="Walmart" className="clientImg" />
            <img src={Adobe} alt="Adobe" className="clientImg" />
            <img src={Microsoft} alt="Microsoft" className="clientImg" />
            <img src={Facebook} alt="Facebook" className="clientImg" />
          </div> */}
        </div>
        <div className="contact">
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
            <button type="submit" value="Send" className="submitBtn">
              Submit
            </button>
            <div className="links">
              <img src={FacebookIcon} alt="FacebookIcon" className="link" />
              <img src={TwitterIcon} alt="TwitterIcon" className="link" />
              <img src={YouTubeIcon} alt="YouTubeIcon" className="link" />
              <img src={InstagramIcon} alt="InstagramIcon" className="link" />
            </div>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Contact;
