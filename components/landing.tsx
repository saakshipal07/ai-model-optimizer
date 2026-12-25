
'use client'
import {SquareChartGantt,TrendingUp } from 'lucide-react'
import Analyzer from '@/components/Analyzer/analyzer'
import { useState } from 'react'

function Landing() {
 
  const [showAnalyzer,setShowAnalyzer]=useState<boolean>(false);
  
  const handelSubmit =()=>{
  console.log("form submited");
  setShowAnalyzer(true);
  
}
// if (showAnalyzer) {
//   return <Analyzer />;
// }

  return (
  <>
    {!showAnalyzer? (
     <div className=' h-full flex flex-col items-center justify-between  px-10
     py-20 gap-4 md:h-[calc(100vh-78px)]  md:py-60 lg:py-50 
      '>
      <div className=" flex flex-col items-center gap-3 md:gap-8 md:py-10 lg:py-7 lg:gap-8">
          <div className=" text-6xl font-serif text-center py-5 flex flex-col items-center gap-3 md:text-6xl md:py-3 md:gap-2 ">Your AI costs are out of control.<br/><span className="text-blue-900 ">We fix it</span> </div>
          <div className="p-2 flex items-center justify-center flex-col gap-10 md:p-5 md:gap-15 ">
                <p className="text-3xl  max-w-187.5 text-center  md:text-3xl ">Stop overpaying for AI. Analyze your LLM workloads, discover cheaper models and uncover hidden savings without compromising on quality.</p>
                <button className="bg-blue-900 w-fit px-8 py-5 text-3xl font-semibold font-serif  rounded-2xl hover:bg-blue-950 hover:-translate-y-0.5  md:px-4 md:py-4 md:text-2xl"
                onClick={handelSubmit}>Get started</button>
          </div>
          
         
     </div>
     <div className=" p-5 flex flex-col justify-center items-center gap-10  md:flex-row  md:gap-10">
      <div className='flex items-center gap-2 justify-between '>
        <SquareChartGantt size={45}/>
        <h2 className="text-[30px]">Lorem ipsum dolor sit.</h2>
      </div>
      <div className='flex items-center gap-2 justify-between'>
        <TrendingUp size={45} />
        <h2 className="text-[30px]">Lorem ipsum dolor sit.</h2>
      </div>
            </div>
    </div>
      )
      :(
        <Analyzer />
      )}   
</>  

    )    
}

export default Landing
