import React, { useEffect, useState } from 'react'
import Greetings from './Greetings';
export default function() {
  //let name = "Gamana";
  const[name, setName]=useState("Appu");
  const[color, setColor]=useState("Red");
  const[count, setCount] = useState(0);


  useEffect(()=> {
    setTimeout(()=> {
      setCount((count)=> count+1)
    }, 1000);
  });
  return (
    <div>
      <Greetings name={name}/>
      <button onClick={()=>setName("Siddartha R")}>click for change</button>
      <h2>My fav color is {color}!</h2>
      <button onClick={()=>setColor("Black")}>Reveal color</button>
      <h1>The count is {count}</h1>
      <button onClick={()=> setCount(count + 1)}>count</button>
      <h2>The time start now {count}</h2>
    </div>
  )
}
