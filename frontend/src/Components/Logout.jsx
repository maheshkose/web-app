import React, { useContext } from 'react'
import App_context from '../../Context/App_context'

const Logout = () => {

    const {logout, isAuthenticated, setIsAuthenticated} = useContext(App_context);
    
  return (
    <>


    </>
  )
}

export default Logout