import React from 'react'

const VideoCard = ({ data }) => {
  if (!data) return <h1>Loading...</h1>

  const { channelTitle, title, publishedAt, thumbnails } = data?.snippet
  const { viewCount } = data?.statistics
  let years = new Date().getFullYear() - new Date(publishedAt).getFullYear()

  return (
    <div
      className='mb-36 p-2 bg-gray-100 cursor-pointer mx-4'
      style={{
        width: thumbnails?.medium?.width,
        height: thumbnails?.medium?.height,
      }}
    >
      <img src={thumbnails?.medium?.url} className='rounded-xl' />
      {/* <img src={thumbnails?.medium?.url} /> */}
      <ul className='flex flex-wrap'>
        <li className='font-bold mx-2'>{title}</li>
        <li className='text-sm text-gray-600 mx-2'>{channelTitle}</li>
        <li className='text-sm text-gray-600 mx-2'>{years}mo ago</li>
        <li className='text-sm text-gray-600 mx-2'>{viewCount / 1000}k</li>
      </ul>
    </div>
  )
}

export default VideoCard
