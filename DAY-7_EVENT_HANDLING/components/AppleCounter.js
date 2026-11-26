import React from 'react';
import Button from './Button';
import LeftArrow from 'url:../assets/images/left-arrow.svg';
import RightArrow from 'url:../assets/images/right-arrow.svg'
import AppleBasket from './AppleBasket';

import {createRoot} from 'react-dom/client'


const root =createRoot(document.querySelector('#root'))


const totalApples=10
let rightApples=0
let leftApples=totalApples-rightApples;


const AppleCounter = () => {
  const leftClickHandler=()=>{
    if(rightApples>0){
leftApples++
rightApples--
root.render(<AppleCounter/>)
  }
 
  }
  const rightClickHandler=()=>{
      if(leftApples>0){
        leftApples--
    rightApples++ 
    root.render(<AppleCounter/>)
      }


        
    
    
   
   
  }
 


  return (
    <div>
    <section style={
      {
        display:"flex",
        justifyContent:"space-between"

      }
    }>
      
      <AppleBasket appleCount={leftApples} basketName="basket 1"/>     
      <Button imageUrl={LeftArrow} buttonName="Left Arrow" clickHandler={leftClickHandler}/>
      <Button imageUrl={RightArrow}  buttonName="right Arrow" clickHandler={rightClickHandler }/>
      <AppleBasket appleCount={rightApples} basketName="basket 2"/>
    </section>

    <p style={{textAlign:"center",marginTop:"32px"}}>
  <button onClick={()=>{root.render(<AppleCounter/>)}}>Re-render</button>
</p>

    </div>

  );
  
};


export default AppleCounter;
