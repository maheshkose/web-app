import React, { useContext } from 'react'
import './Spinner.css'
import App_Context from '../Context/App_Context'
const Spinner = () => {
    const {spinner, setSpinner} = useContext(App_Context);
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