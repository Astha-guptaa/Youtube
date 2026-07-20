import React from 'react'

const Button = ({name}) => {
  return (
    <div >
      <button className='m-2 px-5 py-1 rounded-xl text-black bg-gray-200'>
        {name}
      </button>
    </div>
  )
}

export default Button
