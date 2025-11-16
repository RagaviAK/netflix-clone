import React from "react";
import "./Footer.css";
import fb_icon from "../../assets/facebook_icon.png";
import insta_icon from "../../assets/instagram_icon.png";
import tw_icon from "../../assets/twitter_icon.png";
import yt_icon from "../../assets/youtube_icon.png";

const Footer = () => {
  return (
    <div className="footer">
      <div className="images">
        <img src={fb_icon} alt="facebook icon" />
        <img src={insta_icon} alt="insta icon" />
        <img src={tw_icon} alt="twitter icon" />
        <img src={yt_icon} alt="youtube icon" />
      </div>
      <div className="footer-content">
        <ul>
          <li>Audio Description</li>
          <li>Help Centre</li>
          <li>Gift Cards</li>
          <li>Media Centre</li>
          <li>Investor Relations</li>
          <li>Jobs</li>
          <li>Terms of Use</li>
          <li>Privacy</li>
          <li>Legal Notices</li>
          <li>Cookie Preferences</li>
          <li>Corporate Information</li>
          <li>Contact Us</li>
        </ul>
      </div>
      <p>
        @1997-2023 Netflix,Inc
      </p>
    </div>
  );
};

export default Footer;
