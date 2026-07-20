import React from 'react'

const ChatMessages = ({name, message}) => {
  return (
    <div className='flex m-2 border-b'>
      <img
        alt='user'
        src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRc5RoohZ-Qra7bGP-hiK3dL8yyNZum2nc958IOTmIdyA&s=10'
        className='h-8'
      />
      <span className='font-bold mx-4'>{name}</span>
      <span className=''>{message}</span>
    </div>
  )
}

export default ChatMessages
