import React, { useState } from 'react'
import Navbar from './pages/Navbar'
import Home from './pages/Home'
import Glass from './pages/Glass'
import Footer from './pages/Footer'
const App = () => {

  const [mode, setmode] = useState(true)
  
  const modeHandler = () => {
        if (mode) {

            document.body.style.backgroundColor = "#EDEDED"
            document.body.style.color = "black"

        } else {

            document.body.style.backgroundColor = "black"
            document.body.style.color = "white"
        }
        setmode(prev => !prev);
      }
  return (
    <div className=''>
      <Navbar mode={mode} modeHandler={modeHandler} />
      <main>
        <Home mode={mode} />
        <Glass mode={mode} />
        <Footer mode={mode} />
      </main>
    </div>
  )
}

export default App