import React from 'react'

function Cards() {
  return (
    <div className='h-screen w-full bg-black flex items-center gap-7 p-10'>
        <div className="cardcontainer w-1/2">
            <div className="cards relative bg-green-900 rounded-2xl w-full  h-[50vh] flex items-center justify-center">
              <img src="https://ochi.design/wp-content/uploads/2022/04/logo001.svg" className='' alt="" />
             <button className='px-4 py-2 absolute left-7 bottom-7 text-[#CDEA68] rounded-3xl border-[1px] border-[#CDEA68]'>@2019-2020</button>
        </div>
        </div>
        <div className="cardcontainer w-1/2 h-[50vh] flex gap-7">
        <div className="card relative bg-zinc-600 rounded-2xl w-1/2 h-full flex items-center justify-center">
          <img src="https://ochi.design/wp-content/uploads/2022/04/logo002.svg" className='' />
          <button className=' px-2 py-1 absolute left-5 bottom-5 text-[white] rounded-3xl border-[1px] border-[#fff]'>RATING 5.0 ON CLUTCH</button>
        </div>
        <div className="card relative bg-[#1f1e1e] rounded-2xl w-1/2 h-full flex items-center justify-center">
          <img src="https://ochi.design/wp-content/uploads/2022/04/logo003.png" className=' w-32' />
          <button className=' px-2 py-1 absolute left-5 bottom-5 text-[white] rounded-3xl border-[1px] border-[#fff]'>BUSINESS BOOTCAMP ALUMNI</button>
        </div>
        </div>
    </div>
  )
}

export default Cards