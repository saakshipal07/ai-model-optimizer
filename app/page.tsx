// import Image from "next/image";
import Landing from "@/components/landing"
import { Mail, Globe,Moon } from 'lucide-react'


export default function Home() {
  return (
    <>
      <nav className="bg-cyan-900 flex justify-between items-center w-full px-5 py-4 md:px-25">
        <h1 className="text-amber-100 text-3xl font-serif font-semibold  sm:text-4xl
        "> Model Optimizer</h1>
        <div className=" px-8 flex justify-around items-center gap-2 sm:gap-8 md:gap-6">
          <Mail  size={40} className="cursor-pointer hover:-translate-y-0.5 hover:text-amber-100" />
          <Globe size={40} className="cursor-pointer hover:-translate-y-0.5 hover:text-amber-100" />
          <Moon size={40} className="cursor-pointer hover:-translate-y-0.5 hover:text-amber-100"  />

        </div>
      </nav>
   {/* <div> */}
    
    <Landing/>
 
   {/* </div> */}
     </>
  );
}
