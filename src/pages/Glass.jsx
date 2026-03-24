import { MapPin, Radius, MoveUpRight, Github, Aperture, Twitter, Linkedin } from "lucide-react";
import React, { useEffect, useState } from 'react'
import Livetime from '../components/Livetime'
import RainShower from "../components/RainShower";
import Social from "../components/social";
const Glass = ({ mode }) => {

  const [rain, setrain] = useState(true)
  const [scrollimg, setscrollimg] = useState("")

  const handleMouseMove = (e) => {
    const { innerWidth } = window;
    const mouseX = e.clientX;


    // Convert mouse position to -50 → +50 range
    if (mouseX > 0) {
      const move = (mouseX / innerWidth - 1) * 1000;
      setscrollimg(move);
    } else {
      const move = (mouseX / innerWidth - 1) * 1000;
      setscrollimg(move);

    }


  };
  const Rainhandler = () => {
    setrain(true)
    setTimeout(() => setrain(false), 1000)
  }

  const image = [
    { "pic": "first.avif" },
    { "pic": "second.jpg" },
    { "pic": "third.jpg" },
    { "pic": "forth.jpeg" },
    { "pic": "fifth.jpeg" }
  ]

  return (
    <div className='h-100% w-100% px-1  sm:px-5 py-15'>

      <div className="p-3  ">

        <div className=' lg:flex w-full items-center  gap-5'>
          <div className={`w-full lg:w-[25%] h-110 mb-5 rounded-3xl ${mode ? "black-glass" : "white-glass"}`}>

            <div className="p-8   justify-center items-center">
              <div className="flex sm:flex-col  gap-2">
                <h1 className="text-3xl font-serif tracking-tight">Avinash</h1>
                <h2 className="text-3xl tracking-tight font-serif 
               text-grays mt-0 sm:-mt-4">Kushwaha</h2>
              </div>
              <div className="flex items-center  gap-2 mt-4 text-sm text-grays">
                <MapPin size={16} />
                <span className="font-bold">MUMBAI, IN • <Livetime /> </span>
              </div>
            </div>

            <div className=" w-full  overflow-x-auto justify-center flex items-center  gap-3  mt-5 [&::-webkit-scrollbar]:hidden">
              {

                [...image, ...image].map((item) => {
                  return <img  className="w-20 h-28 cursor-pointer object-cover rounded-xl" src={item.pic} />
                })
              }
            </div>

            <div className="px-8 mt-10  text-gray-400/75">
              <hr />
            </div>

            <div className="flex justify-center mt-6 ">
              <Social mode={mode} />
            </div>
          </div>


          <div className={`flex-1 relative w-full lg:w-[50%] h-110 rounded-3xl mb-5 p-8 ${mode ? "black-glass" : "white-glass"} `}>
            
            <div class="flex justify-between text-xs text-zinc-500 uppercase tracking-widest">
              <span>Detail-Driven UI</span>
              <span>Philosophy +</span>
            </div>

            <h1 class="text-4xl font-bold text-white mt-8">
              Interfaces
            </h1>

            <h2 class="text-4xl italic text-zinc-400 -mt-1">
              you can feel.
            </h2>

            <p class="text-zinc-500 mt-6 max-w-md">
              I strive to create digital experiences that feel organic and human,
              where every pixel has a purpose.
            </p>

            <div class="flex gap-3 mt-6">
              <span class="px-4 py-1 text-sm rounded-full border border-purple-500 text-purple-400">
                Motion
              </span>
              <span class="px-4 py-1 text-sm rounded-full border border-white/20 text-zinc-400">
                Type
              </span>
              <span class="px-4 py-1 text-sm rounded-full border border-white/20 text-zinc-400">
                Feedback
              </span>
              <span class="px-4 py-1 text-sm rounded-full border border-white/20 text-zinc-400">
                Craft
              </span>


            </div >

              


          </div>
          


          <div className={`wfull lg:w-[25%] h-110 rounded-3xl mb-5 px-8 py-6 ${mode ? "black-glass" : "white-glass"}`}>
            <div class="flex items-center gap-3 mb-3">
              <div class="w-10 h-10 rounded-full border border-grays
               flex items-center  justify-center text-grays">
                <Aperture className="animate-spin" strokeWidth={1} />
              </div>
              <div class="flex items-center gap-2 px-4 py-2 rounded-full
              bg-transparent border border-grays text-sm ">
                <span class="w-2 h-2  animate-pulse bg-green-700 rounded-full"></span>
                <h1 className="text-[13px] whitespace-nowrap">Available for work</h1>
              </div>
            </div>

            <div className="flex justify-between">
              <div>
                <h1 class=" text-[clamp(1rem,2.5vw,2.5rem)]  whitespace-nowrap font-serif leading-tighter">
                  LET'S BUILD </h1>
                <h2 className="text-[28px] lg:text-[20px] font-serif -mt-2">SOMETHING</h2>

                <h2 class="text-[clamp(1rem,1.8vw,1.8rem)]   font-light text-green-400 ">
                  that users love and.
                </h2 >
                <h2 className="text-[clamp(1rem,1.8vw,1.8rem)]  italic font-light text-green-400 -mt-2">competitors fear.</h2>
              </div>
              <div className="flex lg:hidden ml-10 sm:mr-20 w-25 h-30 object-cover">
                <img src="robot.gif" alt="" />
              </div>
            </div>

            <div className="px-2 mt-6 mb-5 text-gray-400/75">
              <hr />
            </div>
            <div className="flex items-center gap-3 group cursor-pointer">
              <Radius className="text-red-500 group-hover:animate-spin" size={25} strokeWidth={2} />

              <span
                className="  relative w-full inline-block text-2xl z-10 ">
                𝔥𝔢𝔩𝔩𝔬@𝔞𝔳𝔦.𝔦𝔫
                <div className="absolute  left-0 -bottom-2 h-[3px] w-0 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 transition-all duration-500 group-hover:w-full rounded-full">
                </div>

              </span>
            </div>

            <p class="text-xs  text-zinc-500 tracking-[0.3em] mt-7">
              TAP TO COPY EMAIL
            </p>
            <div className="mt-4 w-full">
              <button
                className={`group text-sm whitespace-nowrap w-full justify-center flex items-center gap-3 px-8 py-4 
                ${mode ? "bg-white text-black" : "bg-black text-white"}  font-semibold tracking-widest 
                  rounded-full transition-all duration-500 
                 hover:bg-blue-500 hover:text-white hover:-translate-y-2`}
              >
                <span>CONNECT NOW</span>

                <MoveUpRight
                  className="transition-all duration-500 group-hover:translate-x-2 group-hover:-translate-y-1"
                  size={20}
                />
              </button>
            </div>

          </div>
          

        </div>
      <div className='relative lg:flex w-full items-center gap-5 lg:gap-5 '>

              <div className={`flex-1  relative  w-full mb-5 lg:w-[50%] h-110 rounded-3xl p-8 ${mode ? "black-glass" : "white-glass"}`}>

              </div>

              <div className={`w-full lg:w-[50%] mb-5 h-110 rounded-3xl overflow-hidden ${mode ? "black-glass" : "white-glass"}`}></div>
              <div class="hidden  lg:flex absolute -bottom-178 left-1/2 -translate-x-1/2
                w-85 h-85 rounded-full border  border-white/10">
              </div>
            </div>
            <div
              className={`absolute top-3/4 left-1/2 mt-130 -translate-x-1/2 
              w-[320px] h-[320px]
               ${mode ? "bg-black" : "bg-[#EDEDED]"}
                    rounded-full`}
            >

            </div>  
      </div>
      

    </div >
  )
}

export default Glass
