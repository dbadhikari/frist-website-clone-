import React from 'react'
import Head from "./head"
import Body from "./body"

const section1 = (props) => {
  
  return (
    <div className='font-[Arial] w-full h-screen  p-8 box-border overflow-hidden'>
   <Head />
   <Body user={props.user}/>
   

    </div>
  )
}

export default section1