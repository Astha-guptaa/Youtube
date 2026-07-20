import React from 'react'
import Button from './Button'

const buttonList = [
  'All',
  'Music',
  'Sitcoms',
  'Live',
  'Game Shows',
  'Cricket',
  'Gaming',
  'News'
]

const ButtonList = () => {
  return (
    <div className='flex mx-4'>
      {buttonList.map((button) => (
        <Button name={button} />
      ))}
    </div>
  )
}

export default ButtonList
