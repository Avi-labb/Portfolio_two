import React, { useEffect, useState } from 'react'

const Livetime = () => {
    const [time, settime] = useState("")
    useEffect(()=>{

        const Time=setInterval(() => {
        const currentTime =new Date().toLocaleTimeString("en-IN")
        settime(currentTime)        
        }, 1000);
        
     return ()=> clearInterval(Time)
    },[])

    
  return (
    <>
    <span className='font-bold'>{time}</span>
    </>
  )
}

export default Livetime