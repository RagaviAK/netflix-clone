import React from "react";
import "./Home.css";
import Navbar from "../../Components/Navbar/Navbar.jsx";
import hero_banner from "../../assets/hero_banner.jpg";
import hero_title from "../../assets/hero_title.png";
import play_icon from "../../assets/play_icon.png";
import info_icon from "../../assets/info_icon.png";
import TitleCard from "../../Components/TitleCards/TitleCard.jsx";
import Footer from "../../Components/Footer/Footer.jsx";



const Home = () => {
  return (
    <div className="home">
      <Navbar />
      <div className="hero">
        <img src={hero_banner} alt="hero Banner" className="hero-banner" />
        <div className="hero-caption">
          <img src={hero_title} alt="Hero Caption" className="title-img" />
          <p>
            Hakan, an ordinary shopkeeper, discovers he is the last protector of
            Istanbul.Bound by destiny, he must wield an ancient power to fight
            enemies.
          </p>
          <div className="hero-btn">
            <button className="btn">            
              <img src={play_icon} alt="playbutton" />
              Play
            </button>
            <button className="btn dark-btn">
              <img src={info_icon} alt="moreinfo" />
              More Info
            </button>
          </div>
      
      <TitleCard/>
       </div>
      </div>
      <div className="SubSections">
      <TitleCard title="Blockbuster Movies" category="popular"/>
      <TitleCard title="Only on Netflix"  category="top_rated" />
      <TitleCard title="Upcomming" category="upcoming"/>
      <TitleCard title="Top Pics for You"  category="now_playing"/> 
      </div>
      <Footer/>
    </div>
  );
};

export default Home;
