import React, { useEffect, useState } from 'react'

const RainShower = ({mode}) => {
    const [count, setcount] = useState(180)

    useEffect(()=>{
        const handler=()=>{
        if(window.innerWidth<640){
            setcount(100)
        }else{
            setcount(180)
        }
    }
        handler()
        window.addEventListener('resize',handler)
        return  window.addEventListener('resize',handler)

    },[])
  return (
    
    <div className='overflow-hidden inset-0 absolute pointer-events-none'>
        {[...Array(count)].map((i,idx) => {
          return <div key={idx} className={`absolute ${mode ? "bg-white":"bg-black"} w-[3px] h-[3px] rounded-full  animate-float`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDuration: `${Math.random() * 10+2 }s`,
              animationDelay: `${Math.random() * 5}s`
            }}
          />
        })}
      </div>
      
  )
}

export default RainShower