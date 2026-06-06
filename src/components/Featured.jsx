import { motion, useAnimate, useAnimation } from 'framer-motion'
import { Power4 } from 'gsap'
import React from 'react'

function Featured() {
    const cards=[useAnimation(),useAnimation()];

    const HandleHover=(index)=>{
       cards[index].start({y:"0"})
    }
    const HandleHoverend=(index)=>{
       cards[index].start({y:"100%"})
    }
  return (
    <div className='w-full py-20 bg-black rounded-tr-3xl rounded-tl-3xl'>
        <div className="w-full px-16 border-b-[1px] border-zinc-600 pb-16">
            <h1 className='text-6xl tracking-tight text-white'>Featured projects</h1> 
        </div>               
        <div className="cards  w-full flex pl-16 pr-16 pb-16 pt-16 gap-10">
            <motion.div 
            onHoverStart={()=>HandleHover(0)}
            onHoverEnd={()=>HandleHoverend(0)}
             className="cardcontainer relative w-1/2  h-[75vh] ">
            <h1 className='overflow-hidden flex absolute tracking-tighter font-bold text-8xl top-1/2 ml-4 -translate-x-[50%] -translate-y-[50%] left-full z-[9] leading-none text-[#b2d142]'>
            {"FYDE".split('').map((item,index)=>
            <motion.span
             initial={{y:"100%"}} 
             animate={cards[0]}  
             transition={{ease:[0.22,1,0.36,1],delay:index*0.1}}
             className='inline-block'>
            {item}</motion.span>)}

            </h1>
            <div className="card w-full h-full bg-[url('https://ochi.design/wp-content/uploads/2023/10/Fyde_Illustration_Crypto_2-663x551.png')] bg-slate-300 rounded-xl ">
            </div>
        </motion.div>
             <motion.div 
             onHoverStart={()=>HandleHover(1)}
             onHoverEnd={()=>HandleHoverend(1)}
             className="cardcontainer relative w-1/2 h-[75vh] ">
            <h1 className=' absolute flex overflow-hidden tracking-tighter font-bold text-8xl top-1/2 mr-4 translate-x-[50%] -translate-y-[50%] right-full z-[9] leading-none text-[#b2d142]'>
            {"VISE".split('').map((item,index)=>
            <motion.span
             initial={{y:"100%"}} 
             animate={cards[1]}  
             transition={{ease:[0.22,1,0.36,1],delay:index*0.1}}
             className='inline-block'>
            {item}</motion.span>)}

                </h1>
            <div className="card w-full h-full  rounded-xl  bg-green-600 bg-[url('https://ochi.design/wp-content/uploads/2022/09/Vise_front2-663x551.jpg')]">
            </div>
        </motion.div>
    </div>
    </div>
  )
}

export default Featured
