import React from 'react'
function About() {
  return (
    <div className='w-full  p-20 bg-[#CDEA68] rounded-tl-3xl rounded-tr-3xl'>
        <h1 className='text-black text-[3vw] selection:text-green-600 leading-[4vw] pb-[2vw]'>Ochi is a strategic partner for fast-grow­ing tech
             businesses that need to raise funds, sell prod­ucts,
              ex­plain com­plex ideas, and hire great peo­ple.</h1>
              <div className="about2 w-full border-t-[1px] flex pt-10 selection:text-green-600 border-zinc-600 bg-[#CDEA68]">
                <div className="w-1/2">
                  <h1 className='text-6xl text-black'>Our approach:</h1>
                  <button className='mt-5 ml-4 px-7 font-light py-3 bg-zinc-900 rounded-full  text-white flex items-center gap-3'>
                    READ MORE
                  <div className='w-2 h-2 rounded-full ml-3 bg-white '></div>
                  </button>
                </div>
                <div className="w-1/2 h-[70vh] bg-green-600 rounded-2xl mt-4">
                  <img src="https://addons-media.operacdn.com/media/CACHE/images/themes/15/145415/1.0-rev1/images/2e1e9a6f-a31c-468f-9a48-98cb05ab0351/6b84965b2f51c942e398e427343f9570.jpg" className='rounded-2xl h-[100%]' />
                </div>

              </div>
    </div>
  )
}

export default About