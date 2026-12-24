import React from 'react'
import {Sparkles,NotepadText} from 'lucide-react'
// import Workloadform from '@/components/Analyzer/Workloadform'


function Analyzer() {
  return (
   <main className='w-full min-h-screen flex flex-col items-center justify-between py-15 px-15'>
    <div className=' flex flex-col w-[90%] items-center justify-center  text-center gap-15'>
      <h1 className='text-[60px] font-serif  font-semibold'>Lets Optimize Your AI Cost.</h1>
      <div className='flex items-center justify-center text-center  '>
        <p className='w-[25%] text-4xl md:w-[35%]'>Understand your current AI spending and discover opportunities to save.</p>
      </div>
      <div className='flex  flex-col justify-center items-center gap-10 md:flex md:flex-row '>
       <div className='flex gap-1 flex-col items-start border-2 border-gray-600
      hover:border-blue-500 px-10  py-2 rounded-2xl sm:w-112.5  hover:border-3 md:px-1 md:py-4  ' >
        <Sparkles size={32} />
        <h2 className="text-[30px]">Describe with AI</h2>
        <p className='text-2xl w-[70%] text-left md:w-[95%]'>Describe your workload in plain english</p>
      </div>
      <div className='flex gap-1 flex-col items-start border-2 border-gray-600
      hover:border-blue-500 px-10  py-2 rounded-2xl sm:w-112.5 hover:border-3   md:px-2 md:py-4'>
        <NotepadText size={32} />
        <h2 className="text-[30px]">Manual Entry</h2>
        <p className='text-2xl w-[70%] text-left'>Enter workload details yourself.</p>
      </div>
      
      </div>
    </div>
    <div className='manual-form'>
      {/* <Workloadform/> */}
      Form is Added Later
    </div>
  
   </main>
  )
}

export default Analyzer
