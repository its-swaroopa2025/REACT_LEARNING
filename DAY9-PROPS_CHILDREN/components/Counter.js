import React, { useState } from 'react'
import styles from './counter.module.css'

export default function Counter({children}) {
const [count,setCount]=useState(0)
//  const myStateArr=useState(0)
//  const count=myStateArr[0]
//  const setCount=myStateArr[1]
  return (
    <div style={{textAlign:"center"}}>
      <h1>{count}</h1>
       <button className={[styles.buttton ,styles.abc].join(' ')} style={{margin:"70px"}} onClick={()=>{setCount(count+1)
        setCount(count+1)
        //(prevCount)=>{prevCount+1}
       }}>
        
          {children}
        
       </button>
    </div>
  )
}
