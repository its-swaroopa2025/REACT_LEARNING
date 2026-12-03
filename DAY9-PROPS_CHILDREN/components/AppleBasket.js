import React from 'react'

export default function AppleBasket({appleCount,basketName}) {
  return (
    <div className="basket-1">
      <h1><span>{appleCount}</span>Apples</h1>
      <p>{basketName}{appleCount===10?'(full)':'(not full)'}</p>
    </div>
  )
}
