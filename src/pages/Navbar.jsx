import React, { useEffect, useState } from 'react'
import { ChevronDown, Link2,Webhook, BookA, Contact, ToggleLeftIcon, ToggleRightIcon } from 'lucide-react'


const Navbar = ({mode,modeHandler}) => {

    const [open, setopen] = useState(false)
    const [scroll, setscroll] = useState(false)

    useEffect(() => {
        const handlerScroll=()=>{
        if(window.scrollY>50){
            setscroll(true)
        }else{
            setscroll(false)
        }
    }
    window.addEventListener("scroll",handlerScroll)
    return   window.addEventListener("scroll",handlerScroll)
    },[])

    
    
    return (
        <div className='fixed z-50 top-0 right-0 left-0 px-3  py-2'>
            <div className='w-full mx-auto px-5 py-6 md:py-2 flex  items-center justify-center md:justify-between'>


                <div className='  flex items-center justify-center p-1'>
                    <div className='hidden md:flex  mr-1.5'>
                        <h1 className=' text-[30px]'>𖤬𖤰</h1>
                    </div>
                    <div className={`hidden  trasition-all duration-500 ${scroll ? "-translate-x-full opacity-0" : "translate-x-0 opacity-100"} md:flex items-center gap-2`}>
                        <span className='text-3xl font-thin mb-1 text-primary/30'>|</span>
                        <span className='text-4xl mb-4 text-green-600 '>.</span>
                        <div className='text-[11px] uppercase mt-1'>
                            <h1 className='text-gray-400 whitespace-nowrap'>Creative Engineer</h1>
                            <h1 className='text-green-600 whitespace-nowrap'>Building The  future</h1>
                        </div>
                    </div>
                </div>


                <div className={`md:hidden ${mode ? "glass":"light-glass"} flex gap-3 border border-gray-300/30 items-center rounded-3xl px-5 py-1`}>
                    <h1 className='text-[25px]'>𖤬𖤰</h1>
                    <span className='text-3xl font-thin mb-1 text-primary/30'>|</span>
                    <h1 className='text-[15px] font-semibold'>Avinash Kushwaha</h1>
                    <div onClick={modeHandler}>
                        {mode ? (
                            <ToggleRightIcon className="text-green-500 transition-all duration-300 scale-100" size={36} strokeWidth={0.75}
                            />
                        ) : (
                            <ToggleLeftIcon className='text-gray-400 transition-all duration-300 scale-100'
                                size={36}
                                strokeWidth={0.75} />
                        )}
                    </div>
                </div>


                <div className='flex gap-2 items-center'>
                    <div className={`hidden ${mode ? "glass":"light-glass"} lg:flex ${scroll ? "mr-75":""} transition-all duration-500 items-center border border-gray-400/40  rounded-full px-4   py-1.5`}>
                        <div className='flex items-center  '>
                            <div className='flex relative font-serif text-gray-400 items-center gap-2  cursor-pointer  text-[15.5px]  '>
                                <h1 className={`rounded-full px-3 py-1
                                ${mode ? "hover:bg-white hover:text-black":"hover:bg-black hover:text-white" }
                                  transition-all duration-300`}>
                                Home</h1>
                                <h1 className={`rounded-full px-3 py-1
                                ${mode ? "hover:bg-white hover:text-black":"hover:bg-black hover:text-white" }
                                  transition-all duration-300`}>Blogs</h1>
                                <h1 className={`rounded-full px-3 py-1
                                ${mode ? "hover:bg-white hover:text-black":"hover:bg-black hover:text-white" }
                                  transition-all duration-300`}>Work</h1>
                                <h1 className={`rounded-full px-3 py-1 flex
                                ${mode ? "hover:bg-white hover:text-black":"hover:bg-black hover:text-white" }
                                  transition-all duration-300`}
                                    onMouseOver={() => setopen(prev => !prev)}

                                >More
                                    <ChevronDown
                                        className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}
                                        onMouseOver={() => setopen(prev => !prev)}

                                        size={20}
                                        strokeWidth={0.8} />
                                </h1>



                                <div>
                                    {open && (

                                        <div className="absolute w-110 h-52 top-12.5 left-30 animate-change bg-transparent border border-grays p-1.5                             rounded-2xl shadow-lg ">
                                            <div className='flex w-full h-full  items-center gap-[3px]'>
                                                <div className='w-full flex h-full rounded-2xl '>
                                                    <img className="object-cover h-full hover:scale-98 rounded-xl" src="labs.jpg" alt="" />
                                                    <h1 className='absolute px-3  text-white font-bold bottom-12'>Labs</h1>
                                                    <h2 className='absolute block text-[12px] px-3 py-1 bottom-2 text-white font-bold'>Experimental Playground & <span className='block text-[10px] '>Fun Micro-Tool</span></h2>
                                                </div>
                                                <div className='h-full block  mt-1 p-1'>
                                                    <div className="w-48 h-14 mb-2 rounded-2xl px-3 py-2 flex items-center gap-5 
                                                    bg-gray-200/10 hover:bg-gray-200/20 transition-all duration-300 
                                                    cursor-pointer shadow-md hover:shadow-lg">

                                                        <div className="p-0.5 rounded-lg  bg-black">
                                                            <div className="bg-gray-800 rounded-lg p-2 flex items-center justify-center">
                                                                <Link2 className="text-white" size={18} />
                                                            </div>
                                                        </div>
                                                        <div className="leading-tight">
                                                            <h1 className="text-sm font-medium">
                                                                Links
                                                            </h1>
                                                            <h3 className="text-gray-400 text-xs">
                                                                Social & Profile
                                                            </h3>
                                                        </div>

                                                    </div>
                                                    <div className="w-48 h-14 mb-2 rounded-2xl px-3 py-2 flex items-center gap-5 
                                                    bg-gray-200/10 hover:bg-gray-200/20 transition-all duration-300 
                                                    cursor-pointer shadow-md hover:shadow-lg">

                                                        <div className="p-0.5 rounded-lg  bg-black">
                                                            <div className="bg-gray-800 rounded-lg p-2 flex items-center justify-center">
                                                                <Contact className="text-white" size={18} />
                                                            </div>
                                                        </div>
                                                        <div className="leading-tight">
                                                            <h1 className=" text-sm font-medium">
                                                                Contact
                                                            </h1>
                                                            <h3 className="text-gray-400 text-xs">
                                                                Call & Msg
                                                            </h3>
                                                        </div>

                                                    </div>
                                                    <div className="w-48 h-14 mb-2 rounded-2xl px-3 py-2 flex items-center gap-5 
                                                    bg-gray-200/10 hover:bg-gray-200/20 transition-all duration-300 
                                                    cursor-pointer shadow-md hover:shadow-lg">

                                                        <div className="p-0.5 rounded-lg  bg-black">
                                                            <div className="bg-gray-800 rounded-lg p-2 flex items-center justify-center">
                                                                <BookA className="text-white" size={18} />
                                                            </div>
                                                        </div>
                                                        <div className="leading-tight">
                                                            <h1 className=" text-sm font-medium">
                                                                Guest
                                                            </h1>
                                                            <h3 className="text-gray-400 text-xs">
                                                                Sign By Wall
                                                            </h3>
                                                        </div>

                                                    </div>
                                                </div>
                                            </div>

                                        </div>
                                    )}
                                </div>

                            </div>
                            <div className='flex items-center gap-1 font-serif text-gray-400 '>
                                <span className='text-lg mb-0.5 mr-2 font-thin text-primary/30'>|</span>
                                <div className='mr-1.5' onClick={modeHandler}>
                                    {mode ? (
                                        <ToggleLeftIcon className="text-green-500 transition-all duration-300 scale-100" size={36} strokeWidth={0.75}
                                        />
                                    ) : (
                                        <ToggleRightIcon className='text-gray-600 transition-all duration-300 scale-100'
                                            size={36}
                                            strokeWidth={0.75} />
                                    )}
                                </div>
                                <span className={`rounded-full px-3 py-1
                                ${mode ? "hover:bg-white hover:text-black":"hover:bg-black hover:text-white" }
                                  transition-all duration-300`}>
                                    {mode ? "Dark" : "Light"}
                                </span>
                                <div className={`rounded-full px-2 py-1
                                ${mode ? "hover:bg-white hover:text-black":"hover:bg-black hover:text-white" }
                                  transition-all duration-300`}>Call</div>
                            </div>
                        </div>
                    </div>

                    <div className='hidden md:flex items-center border border-gray-400/40 rounded-full p-2'>
                        <Webhook 
                        className='animate-spin cursor-pointer'
                        strokeWidth={1}
                        size={25}/>
                    </div>
                </div>



            </div>
        </div>
    )
}

export default Navbar