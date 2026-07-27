import React from 'react'
import './App.css'
import Navbar from './Navbar'
import Clock from './Clock'

const App = () => {
  return (
    <>
      <div className='background'>
        <div className='dashboard'>
          <Navbar/>
          <Clock/>
        </div>
      </div>
    </>
  )
}

export default App
