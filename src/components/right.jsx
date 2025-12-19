import React from 'react'
import Rightcont from "./rightcont"
const right = (props) => {
  return (
    <div className=' h-120 w-full box-border p-5 flex flex-nowrap gap-5  '>
        {props.user.map(function(elem , idx){
            return<Rightcont key={idx} id={idx} img={elem.img} tag={elem.tag}/>
        })}
        
        
    </div>
  )
}

export default right