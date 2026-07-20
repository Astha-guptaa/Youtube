import React, { useEffect, useState } from 'react'
import ChatMessages from './ChatMessages'
import { useDispatch, useSelector } from 'react-redux'
import { addMessages } from '../utils/chatSlice'
import { generateRandomName, makeRandomMessages } from '../utils/helper'

const LiveChat = () => {
  const [liveMessage, setLiveMessage] = useState('')
  const dispatch = useDispatch()

  const chatMessages = useSelector((store) => store.chat.messages)
  useEffect(() => {
    const i = setInterval(() => {
      dispatch(
        addMessages({
          name: generateRandomName(),
          message: makeRandomMessages(20),
        })
      )
    }, 1500)

    return () => clearInterval(i)
  }, [])

  return (
    <div className='border border-gray-500 shadow rounded'>
      <div className='p-2 h-[400px] flex overflow-y-scroll flex-col-reverse rounded'>
        {chatMessages.map((chatMessage, i) => (
          <ChatMessages key={i} name={chatMessage.name} message={chatMessage.message} />
        ))}
      </div>
      <div className='h-[50px] border border-black'>
        <form
          className='m-2'
          onSubmit={(e) => {
            e.preventDefault();
            dispatch(
              addMessages({
                name: 'Abhishek Pandey',
                message: liveMessage
              })
            ) 
            setLiveMessage('')
          }}
        >
          <input
            className='border border-black p-1 w-4/5 rounded'
            value={liveMessage}
            onChange={(e) => setLiveMessage(e.target.value)}
          />
          <button className='border border-black bg-gray-200 mx-5 p-1 px-2 rounded'>
            Send
          </button>
        </form>
      </div>
    </div>
  )
}

export default LiveChat
