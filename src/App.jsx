import React from 'react'
import Section1 from ".//components/section1"
const App = () => {
  const data=[
    
    {
       img:"https://plus.unsplash.com/premium_photo-1674055047975-70b79b84d871?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
       tag:"Deepa",
    },
    {
      img:"https://plus.unsplash.com/premium_photo-1663040518652-9bc24a06df88?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      tag:"Anu",
    },
    {
      img:"https://images.unsplash.com/photo-1643263400409-b2571a92a3a7?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGJveSUyMHdvcmtpbmd8ZW58MHx8MHx8fDA%3D",
      tag:"Ramesh"
    }
  ]
  return (
    <div>
      <Section1 user={data} />
    </div>
  )
}

export default App