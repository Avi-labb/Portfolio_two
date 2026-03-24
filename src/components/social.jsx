import { Github, Instagram, Linkedin } from 'lucide-react';
import React from 'react'

const Social = ({mode}) => {

  return (
        <div className="flex items-center text-grays gap-4">
                <Linkedin className={`cursor-pointer ${mode ? "hover:text-white":"hover:text-black"}`}/>
              <Github className={`cursor-pointer ${mode ? "hover:text-white":"hover:text-black"}`}/>
              <Instagram className={`cursor-pointer  ${mode ? "hover:text-white":"hover:text-black"}`}/>
            </div>

  )
}

export default Social