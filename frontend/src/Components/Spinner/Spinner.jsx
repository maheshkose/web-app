import React, { useContext } from 'react'
import './Spinner.css'
import App_context from '../../../Context/App_context';

const Spinner = () => {
    const {spinner,setSpinner} = useContext(App_context);
    if (!spinner) {
        return null
    }
  return (
    <div className='spinner-container'>
        <div className="spinner"></div>
        </div>
  )
}

export default Spinner