import { motion } from 'framer-motion';
import React from 'react'
import { MdArrowOutward } from "react-icons/md";

function Landingpage() {
      return (
    <div  data-scroll-speed="-.3" className='w-full h-screen bg-zinc-800  pt-[5.5vw]'>
        <div className="landingtext mt-14 px-[5.8vw]">
            {["WE CREATE","EYE OPENING","PRESENTATIONS"].map((item,index)=>(
                <div className="masker">
                    <div className="w-full flex items-center">
                        
             {index===1 && 
             <motion.div initial={{width:0}}
              animate={{width:"8.5vw"}}
              transition={{ease:[0.76,0,0.24,1],duration:"2"}}
               className="w-[8.5vw] h-[5vw] rounded-lg bg-green-500 mt-3"></motion.div>}
                {/*  using index==1 as this selects the second div cause we are rendering all three divs dynamically here */} 
                <h1 className='text-[7vw] font-semibold tracking-tighter leading-none '>{item}</h1>
                </div>
            </div>
            ))}
        </div>
        <div className="line w-full border-t-[1.5px] border-zinc-700 mt-[8vw] flex justify-between px-20 py-2 items-center">
            {["For public and private companies","From the first pitch to IPO"].map((item,index)=>(
                <p className='text-md font-light leading-none tracking-tight'>{item}</p>
            ))}
            <div className="start flex items-center gap-2">
                <div className="btn uppercase px-4 py-2 text-sm border-[1.5px] border-zinc-500 rounded-full text-md font-light leading-none tracking-tight">
                start the project 
                </div>
                <div className="icon p-2 ml-[1px] border-[1.5px] border-zinc-500 rounded-full">
                <MdArrowOutward />
                </div>
            </div>
        </div>
    </div>
  )
}

export default Landingpage