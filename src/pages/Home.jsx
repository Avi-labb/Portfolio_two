import { MapPin, Layers, CircleDashed } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import RainShower from '../components/RainShower'

const Home = ({mode}) => {
    

    return (
        <div className="  w-full h-screen px-12  py-10 sm:x-12  ">
        <RainShower mode={mode}/>
            <div className=" w-full flex h-full items-end justify-center relative
             ">
                
                <div className="absolute left-4  text-center justify-center text-[11px] sm:text-[14px] ">
                    <MapPin className="mx-auto animation-loc  text-green-500/70" size={28} />
                    <h1 className="mt-2 font-semibold whitespace-nowrap ">
                        BASED IN MUMBAI,
                    </h1>
                    <span className=" text-grays">
                        INDIA
                    </span>
                </div>

                <div className=" text-center  mb-40 sm:mb-22" >
                    <h1 className=" text-[clamp(4rem,12vw,10rem)] font-black animate-move  animation-delay-300  tracking-tight">
                        AVINASH
                    </h1>

                    <h1 className=" text-[clamp(1rem,2.4vw,1.5rem)] tracking-[0.20em] animate-move animation-delay-200 whitespace-nowrap mt-4 text-gray-500">
                        I DESIGN AND BUILD PRODUCTS THAT
                    </h1>

                    <h2 className=" text-[clamp(1.8rem,5vw,3.5rem)]  animate-move animation-delay-100 font-serif ">
                        𝒅𝒆𝒍𝒊𝒗𝒆𝒓   <span className=''>𝒓𝒆𝒂𝒍</span> 𝒊𝒎𝒑𝒂𝒄𝒕
                    </h2>
                </div>
                <div className=" absolute right-4 items-center text-[11px] sm:text-[14px]">
                    <Layers className="mx-auto  animation-loc text-green-500/70" size={32} />
                    <h1 className="mt-2 whitespace-nowrap font-semibold ">
                        FULL STACK DEV,
                    </h1>
                    <span className=" ml-3 whitespace-nowrap text-grays">
                        & DESIGNER
                    </span>
                </div>

            </div>
        </div>
    )
}

export default Home
