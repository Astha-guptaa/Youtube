import React from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'

const Sidebar = () => {
  const isMenuOpen = useSelector((store) => store.app.isMenuOpen)

  if (!isMenuOpen) return null

  return (
    <div className='shadow m-5 w-2/12'>
      <div className='m-2 p-2'>
        <ul>
            <li className='text-xl m-1'>
          <Link to='/'>🏡 Home
          </Link></li>
          <li className='text-xl m-1'>𝕾 Shorts</li>
          <li className='text-xl m-1'>🎥 Videos</li>
          <li className='text-xl m-1'>䷧ Live</li>
        </ul>
      </div>
      <div className='m-2 p-2'>
        <h1 className='font-extrabold text-2xl'>Subscriptions</h1>
        <ul className='p-2'>
          <li className='text-xl m-1'>🎵 Music</li>
          <li className='text-xl m-1'> 🏀 Sports</li>
          <li className='text-xl m-1'> 🎮 Gaming</li>
          <li className='text-xl m-1'>🎬 Movies</li>
        </ul>
      </div>
      <div className='m-2 p-2'>
        <h1 className='text-2xl font-extrabold'>Explore</h1>
        <ul className='p-2'>
          <li className='text-xl m-1'>🛒 Shopping</li>
          <li className='text-xl m-1'>🎵 Music</li>
          <li className='text-xl m-1'>🎮 Gaming</li>
          <li className='text-xl m-1'>🎥 Movies</li>
        </ul>
      </div>
    </div>
  )
}

export default Sidebar
