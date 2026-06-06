import React, { useEffect,useRef,useState } from 'react'

function Eyes() {
    const [rotate,setRotate] = useState(0);
    useEffect(()=>{
        window.addEventListener("mousemove", (e)=>{
          let mouseX=e.clientX;
          let mouseY=e.clientY;
          let deltaX =mouseX-window.innerWidth/2;//center of x-axis on this line we are finding the position 
          //of relative to the center of total width of the screen
          let deltaY =mouseY-window.innerHeight/2;//center of y-axis on this line we are finding the position 
          //of relative to the center of total height of the screen
          //-------finding the angle-----------
          var angle= Math.atan2 (deltaY,deltaX) * (180/Math.PI);//In this line we are converting radians into degrees
          setRotate(angle-180);
           console.log(rotate)
        })
   })
  return (
    <div  className=' w-full h-screen overflow-hidden'>
         <div data-scroll data-scroll-speed="-.7"  className="flex items-center justify-center w-full h-full bg-zinc-500 ">
            <div className="eyes flex items-center justify-center gap-32   ">
                <div className='w-[14vw] h-[14vw] bg-white rounded-full flex justify-center items-center'>
                    <div className='w-[9vw] h-[9vw] bg-zinc-700 rounded-full relative'>
                    <div style={{transform:`translate(-50%,-50%) rotate(${rotate}deg)`}} className="line  w-full h-10 absolute top-1/2 left-1/2 -translate-x-[50%] -translate-y-[50%] ">
                         {/* this lin thing is basically a div just give it a background color and you will remember everything*/}
                           <div className=' w-7 h-7 bg-white rounded-full'></div>       
                        </div>
                    </div>
                </div>
                <div className='w-[14vw] h-[14vw] bg-white rounded-full flex justify-center items-center '>
                    <div className=' relative w-[9vw] h-[9vw] bg-zinc-700 rounded-full flex items-center justify-center'>
                        <div style={{transform: `translate(-50%,-50%) rotate(${rotate}deg)`}} className="line absolute top-1/2 left-1/2 -translate-x-[50%] -translate-y-[50%] w-full h-10 ">
                        <div className=' w-7 h-7 bg-white rounded-full'></div>                                    
                        </div>
                    </div>
                </div>
            </div>
         </div>
    </div>
  )
}

export default Eyes