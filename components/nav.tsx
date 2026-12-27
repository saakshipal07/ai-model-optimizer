import React from 'react'
import { Mail, Globe,Moon } from 'lucide-react'


function nav() {
  return (
    <>
    
      <nav className="bg-cyan-900 flex justify-between items-center w-full px-5 py-4 md:px-25">
        <h1 className="text-amber-100 text-3xl font-serif font-semibold  sm:text-4xl
        "> Model Optimizer</h1>
        <div className=" px-8 flex justify-around items-center  gap-2 sm:gap-8 md:gap-6">
        <p className='text-amber-100 text-[19px] font-serif font-semibold '>Think Smarter. Pay Less.</p>
        </div>
      </nav>
      </>
  )
}

export default nav
