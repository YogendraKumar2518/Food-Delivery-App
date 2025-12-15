import React from 'react'
import './Header.css'
import { assets } from '../../assets/assets'

export default function Header() {
  return (
    <div className="header" style={{background:`url(${assets.header_img})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',}}>
      <div className="header-contents">
        <h2>Order your favourite food here</h2>
        <p>Choose from a diverse menu featuring a delectable array of dishes crafted with the</p>
        <button>View Menu</button>
      </div>
    </div>
  )
}
