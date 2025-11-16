import React, { useEffect, useRef, useState } from 'react'
import "./TitleCard.css"
import card_data from "../../assets/cards/Cards_data.js"
import { Link } from 'react-router-dom'

const TitleCard = ({title,category}) => {
  const cardRef=useRef();
  const [cards,setCards]=useState([]);

  const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJhNmIzNTczODBiMmI3YjU1YWExYjhkOThmMzdjYjA1OCIsIm5iZiI6MTc2MzI3MzYxNS44NDE5OTk4LCJzdWIiOiI2OTE5NmI4ZjllMGVkYjU5OWY4Nzc1MTAiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.W1oPeS4GDc9B-VOBAEGyT2av51Qh52mhwiEUh5B4V40'
  }
};

  const handleCard=(event)=>{
    event.preventDefault=true;
    cardRef.current.scrollLeft+=event.deltaY;
  }

  useEffect(()=>{
    
      fetch(`https://api.themoviedb.org/3/movie/${category?category:"now_playing"}?language=en-US&page=1`, options)
        .then(res => res.json())
        .then(res => setCards(res.results))
        .catch(err => console.error(err));

    cardRef.current.addEventListener("wheel",handleCard);
},[])
  return (
    <div className='class-title'>
      <h2>{title?title:"Popular on Netflix"}</h2>
      <div className='card-list' ref={cardRef}>
      {cards.map((item,index)=>(
        <Link to={`/player/${item.id}`} className="card" key={index}>
          <img src={`https://image.tmdb.org/t/p/w500`+item.backdrop_path}/>
          <p>{item.original_title}</p>
        </Link>

      ))}
      </div>
    </div>
  )
}

export default TitleCard;