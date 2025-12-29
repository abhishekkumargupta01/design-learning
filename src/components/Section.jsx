import React from 'react'
import bannerimage from "../../src/assets/banner.png"

export default function Section() {
  return (
    <div className='px-5 bg-black'>
      <img className='rounded-[5px]' src={bannerimage} alt=""/>
    </div>
  )
}
