import React from 'react'
import Right from "./right"
import Left from "./left"
const body = (props) => {
  return (
    <div className='flex w-full  h-full box-border p-8 '>
    <Left />
    <Right user={props.user}/>
    </div>
  )
}

export default body