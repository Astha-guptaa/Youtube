import React, { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { closeMenu } from '../utils/appSlice'
import { useSearchParams } from 'react-router-dom'
import CommentsContainer from './CommentsContainer'
import LiveChat from './LiveChat'

const WatchPage = () => {
  const [searchParams] = useSearchParams()
  const videoId  = searchParams.get('v')
  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(closeMenu())
  }, [])

  return (
    <div className='p-2 flex flex-col w-full'>
      <div className='flex'>
        <div className='m-5'>
          <iframe
            width='900'
            height='500'
            src={
              'https://www.youtube.com/embed/' +
              videoId +
              '?si=5vX0xt9qT7jtpPgN'
            }
            title='YouTube video player'
            frameBorder='0'
            allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'
            referrerPolicy='strict-origin-when-cross-origin'
            allowFullScreen
          ></iframe>
        </div>
        <div className='m-5 w-full'>
          <h1 className='pb-4 font-bold'>Live Chat</h1>
          <LiveChat />
        </div>
      </div>
      <div className='w-[900px]'>
        <CommentsContainer />
      </div>
    </div>
  )
}

export default WatchPage
