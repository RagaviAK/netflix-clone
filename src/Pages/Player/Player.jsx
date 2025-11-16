import React, { useEffect, useState } from 'react'
import './Player.css'
import back_arrow from "../../assets/back_arrow_icon.png"
import { useNavigate, useParams } from 'react-router-dom'

const Player = () => {

  const {id}=useParams();
  const navigate=useNavigate();

  const [apiData,setApiData]=useState({
    name:"",
    published_at:"",
    type:"",
    key:""
  })

  const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJhNmIzNTczODBiMmI3YjU1YWExYjhkOThmMzdjYjA1OCIsIm5iZiI6MTc2MzI3MzYxNS44NDE5OTk4LCJzdWIiOiI2OTE5NmI4ZjllMGVkYjU5OWY4Nzc1MTAiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.W1oPeS4GDc9B-VOBAEGyT2av51Qh52mhwiEUh5B4V40'
  }
};


  useEffect(()=>{
fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
  .then(res => res.json())
  .then(res => setApiData(res.results[0]))
  .catch(err => console.error(err));
  },[])
  return (
    <div className='Player'>
      <img src={back_arrow} alt="left-arrow" onClick={()=>navigate('/')}/>
      <iframe width="90%" height="90%" src={`https://www.youtube.com/embed/${apiData.key}`}
      title='trailer' frameBorder="0" allowFullScreen></iframe>
      <div className="player-info">
        <p>{apiData.published_at.slice(0,10)}</p>
        <p>{apiData.name}</p>
        <p>{apiData.type}</p>
      </div>
    </div>
  )
}

export default Player