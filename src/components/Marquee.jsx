import { motion } from 'framer-motion'
import React from 'react'

function Marquee() {
  return (
    <div className='w-full py-[12vw] bg-[#004D43] rounded-tl-3xl  rounded-tr-3xl'>
        <div data-scroll-section data-scroll-speed="-.6" className="text border-t-[1.8px]  border-b-[1.8px] border-zinc-300 gap-5  flex whitespace-nowrap overflow-hidden ">
        <motion.h1 initial={{x:0}} animate={{x:"-100%"}} transition={{ease:"linear",repeat:Infinity,duration:8}} className='text-[10vw] mt-12 mb-12  leading-none font-bold -tracking-[8px]'>WE ARE OCHI</motion.h1>         
        <motion.h1 initial={{x:0}} animate={{x:"-100%"}} transition={{ease:"linear",repeat:Infinity,duration:8}} className='text-[10vw] mt-12 mb-12  leading-none font-bold -tracking-[8px]'>WE ARE OCHI</motion.h1>         
        <motion.h1 initial={{x:0}} animate={{x:"-100%"}} transition={{ease:"linear",repeat:Infinity,duration:8}} className='text-[10vw] mt-12 mb-12  leading-none font-bold -tracking-[8px]'>WE ARE OCHI</motion.h1>         
        <motion.h1 initial={{x:0}} animate={{x:"-100%"}} transition={{ease:"linear",repeat:Infinity,duration:8}} className='text-[10vw] mt-12 mb-12  leading-none font-bold -tracking-[8px]'>WE ARE OCHI</motion.h1>         
          </div>
        </div>
  )
}

export default Marquee