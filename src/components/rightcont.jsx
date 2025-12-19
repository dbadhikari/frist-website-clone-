import React from 'react'
import { ArrowRight } from 'lucide-react';
const rightcont = (props) => {
  return (
    <>
    <div className=' h-full overflow-hidden w-70 relative box-border rounded-2xl shrink-0'>
        <img className='w-full h-full ' src={props.img} alt="" />
    <div className='absolute h-full w-full top-0 left-0 flex flex-col gap-2'>
        <h1 className='h-10 w-10 relative  top-10 left-10 bg-amber-100 rounded-full flex justify-center items-center'>{props.id+1}</h1>
        <p  className="pt-55 pl-5 text-white">Lorem ipsum dolor sit sdhjcbsdj scbsdkb j sdiucusd sob accusamus velit exercitationem labore voluptas neque.</p>
        <span className='p-5 flex justify-around gap-6'>
            <button className='bg-green-400 p-1 px-5 rounded-2xl'>{props.tag}</button>
            <button className='bg-green-400 p-1 px-2 rounded-2xl'><ArrowRight /></button>
            </span>
    </div>

        
    </div>
     
     
    </>
  )
}

export default rightcont