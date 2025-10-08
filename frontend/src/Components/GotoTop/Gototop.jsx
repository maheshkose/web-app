import React from 'react'
import './Gototop.css'
import { FaArrowUp } from "react-icons/fa";
const Gototop = () => {
    const gototop= ()=>{
        window.scrollTo({top:0, behavior:'smooth'});
    }
  return (
    <div className='gototop-container'>
        <div onClick={gototop}>
            <FaArrowUp />
            <span>Top</span>
        </div>
    </div>
  )
}

export default Gototop