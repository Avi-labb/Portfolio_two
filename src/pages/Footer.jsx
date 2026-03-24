import React from 'react'
import Social from '../components/social'
import { MoveRight } from 'lucide-react'

const Footer = ({ mode }) => {
  return (
    <div>
      <hr />
      <div className='flex px-6 sm:px-15 py-15 sm:py-30 justify-between items-center'>
        <div>
          <h1 className='text-[clamp(2.5rem,7vw,8rem)] flex items-center  tracking-tighter'>
            <img className="h-10 w-10 sm:h-18  sm:w-18 border mr-2 border-white rounded-full" src="" alt="" />Let's create
          </h1>
          <h2 className=' text-[clamp(2.8rem,6vw,6rem)] -mt-4 whitespace-nowrap text-grays tracking-tighter'> something real.</h2>
        </div>
        <div className="relative  w-17 h-18 md:w-38.5 md:h-40 flex items-center justify-center">

          <div className="absolute inset-0 rounded-full  
                  bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 
                  animate-spin-slow" >
          </div>
          <div className="relative w-[92%] h-[92%] 
                  rounded-full  bg-black backdrop-blur-2xl "style={{ boxShadow: "0 25px 20px black(0,0,0,1)" }}>
          </div>
        </div>
      </div>

      <div className='py-0 sm:py-5 flex px-3 sm:px-10 w-full h-full'>
        <div className={`block w-full lg:flex  justify-between rounded-xl p-5 gap-5 ${mode ? "bg-zinc-900/50":"bg-white"}`}>

          <div className='p font-semibold w-full flex flex-col'>
            <h1 className=' tracking-tight text-[clamp(2.5rem,5vw,3.5rem)] mb-3'>ᴀᴠɪɴᴀꜱʜ</h1>
            <p className='text-[clamp(0.9rem,2vw,1.1rem)] tracking-tighter'>Building digital experiences that matter, one line of code at a time. Crafting interfaces that feel alive, solving problems that make a difference, and turning ideas into reality. Every pixel has a purpose. Every interaction tells a story.</p>
          </div>

          <div className='w-full p-2 lg:flex  justifuy-betwen '>
            <div className='w-full flex'>
              <div className=' w-full flex flex-col py-5'>
                <h3 className='text-zinc-700 mb-2 font-bold text-lg'>General</h3>
                <div className='font-bold flex flex-col justify-between gap-2 py-3 tracking-tight'>
                  <h1 className="group flex cursor-pointer items-center gap-1">Home<MoveRight className='w-0 group-hover:w-5 transition-all duration-500' size={10} strokeWidth={4} />
                    <div className={`absolute  mt-5  h-[2px] w-0 ${mode ? "bg-white": "bg-black"}  transition-all duration-500 group-hover:w-11 rounded-full`}>
                    </div>
                  </h1>
                  <h1 className="group flex cursor-pointer items-center gap-1">Blogs<MoveRight className='w-0 group-hover:w-5 transition-all duration-500' size={10} strokeWidth={4} />
                    <div className={`absolute  mt-5  h-[2px] w-0 ${mode ? "bg-white": "bg-black"}  transition-all duration-500 group-hover:w-11 rounded-full`}>
                    </div>
                  </h1>
                  <h1 className="group flex cursor-pointer items-center gap-1">GuestBook<MoveRight className='w-0 group-hover:w-5 transition-all duration-500' size={10} strokeWidth={4} />
                    <div className={`absolute  mt-5  h-[2px] w-0 ${mode ? "bg-white": "bg-black"}  transition-all duration-500 group-hover:w-20 rounded-full`}>
                    </div>
                  </h1>
                  <h1 className="group flex cursor-pointer items-center gap-1">Uses<MoveRight className='w-0 group-hover:w-5 transition-all duration-500' size={10} strokeWidth={4} />
                    <div className={`absolute  mt-5  h-[2px] w-0 ${mode ? "bg-white": "bg-black"}  transition-all duration-500 group-hover:w-9 rounded-full`}>
                    </div>
                  </h1>
                </div>
              </div>

              <div className='w-full flex flex-col  py-5'>
                <h3 className='text-zinc-700 mb-2 font-bold text-lg'>About</h3>
                <div className='font-bold flex flex-col gap-2 py-3 tracking-tight'>
                  <h1 className="group flex cursor-pointer items-center gap-1">Aboutme<MoveRight className='w-0 group-hover:w-5 transition-all duration-500' size={10} strokeWidth={4} />
                    <div className={`absolute  mt-5  h-[2px] w-0 ${mode ? "bg-white": "bg-black"}  transition-all duration-500 group-hover:w-16 rounded-full`}>
                    </div>
                  </h1>
                  <h1 className="group flex cursor-pointer items-center gap-1">Contact<MoveRight className='w-0 group-hover:w-5 transition-all duration-500' size={10} strokeWidth={4} />
                    <div className={`absolute  mt-5  h-[2px] w-0 ${mode ? "bg-white": "bg-black"}  transition-all duration-500 group-hover:w-14 rounded-full`}>
                    </div>
                  </h1>
                  <h1 className="group flex cursor-pointer items-center gap-1">Project<MoveRight className='w-0 group-hover:w-5 transition-all duration-500' size={10} strokeWidth={4} />
                    <div className={`absolute  mt-5  h-[2px] w-0 ${mode ? "bg-white": "bg-black"}  transition-all duration-500 group-hover:w-13 rounded-full`}>
                    </div>
                  </h1>
                </div>
              </div>
            </div>
            <div className='w-full flex'>
              <div className='w-full flex flex-col  py-5'>
                <h3 className='text-zinc-700 mb-2 font-bold text-lg'>Startup</h3>
                <div className='font-bold flex flex-col gap-2 py-3 tracking-tight'>
                  <h1 className="group flex cursor-pointer items-center gap-1">AJ<MoveRight className='w-0 group-hover:w-5 transition-all duration-500' size={10} strokeWidth={4} />
                    <div className={`absolute  mt-5  h-[2px] w-0 ${mode ? "bg-white": "bg-black"}  transition-all duration-500 group-hover:w-11 rounded-full`}>
                    </div>
                  </h1>
                  <h1 className="group flex cursor-pointer items-center gap-1">AJAI<MoveRight className='w-0 group-hover:w-5 transition-all duration-500' size={10} strokeWidth={4} />
                    <div className={`absolute  mt-5  h-[2px] w-0 ${mode ? "bg-white": "bg-black"}  transition-all duration-500 group-hover:w-11 rounded-full`}>
                    </div>
                  </h1>
                </div>
              </div>
              <div className='w-full flex flex-col py-5'>
                <h3 className='text-zinc-700 mb-2 font-bold text-lg'>Legal</h3>
                <div className='font-bold flex flex-col gap-2 py-3 tracking-tight'>
                  <h1 className="group flex cursor-pointer items-center gap-1">Privacy Policy<MoveRight className='w-0 group-hover:w-5 transition-all duration-500' size={10} strokeWidth={4} />
                    <div className={`absolute  mt-5  h-[2px] w-0 ${mode ? "bg-white": "bg-black"}  transition-all duration-500 group-hover:w-25 rounded-full`}>
                    </div>
                  </h1>
                  <h1 className="group flex cursor-pointer items-center gap-1">Terms & Condition<MoveRight className='w-0 group-hover:w-5 transition-all duration-500' size={10} strokeWidth={4} />
                    <div className={`absolute  mt-5  h-[2px] w-0 ${mode ? "bg-white": "bg-black"}  transition-all duration-500 group-hover:w-34 rounded-full`}>
                    </div>
                  </h1>
                </div>

                <hr />
                <button className={`px-2 text-center rounded-lg cursor-pointer py-1 text-white mt-2 mb-2 bg-zinc-900/60 hover:bg-zinc-900`}>Protected</button>
                <p className='text-[10px] mt-1 whitespace-nowrap'>This site is proctected.Read our</p><p className='text-[10px] -mt-1'> <a className='underline  cursor-pointer'>privacy policy</a> & <span className='underline  text-[10px] cursor-pointer'>Terms.</span> </p>

              </div>
            </div>
          </div>
        </div>
      </div>


      <div className='px-12'>
        <hr className='mb-2 mt-10 ' />
      </div>
      <div className='flex-1 sm:flex px-12 mb-5  justify-between'>
        <div className='mb-2 sm:mb-0'>
          <h1 className='text-[clamp(0.8rem,1vw,1rem)]'>© 2026 AVINASH KUSHWAHA. ALL RIGHTS RESERVED.</h1>
        </div>
        <div className='text-sm sm:text-2xl '>
          <Social mode={mode} />
        </div>
      </div>
    </div>
  )
}

export default Footer