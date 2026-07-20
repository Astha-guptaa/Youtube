import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { toggleMenu } from '../utils/appSlice'
import { useState, useEffect } from 'react'
import { YOUTUBE_SUGGESTIONS_API } from '../utils/constants'
import { cacheResults } from '../utils/searchSlice'

const Head = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [suggestions, setSuggestions] = useState([])
  const [showSuggestioons, setShowSuggestions] = useState(false)
  const searchCache = useSelector((store) => store.search)

  const dispatch = useDispatch()

  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchCache[searchQuery]) {
        setSuggestions(searchCache[searchQuery])
      } else {
        fetchSuggestion()
      }
    }, 200)

    return () => {
      clearTimeout(timer)
    }
  }, [searchQuery])

  const fetchSuggestion = async () => {
    const data = await fetch(YOUTUBE_SUGGESTIONS_API + searchQuery)
    const json = await data.json()
    setSuggestions(json[1])
    dispatch(
      cacheResults({
        [searchQuery]: json[1],
      })
    )
  }

  const toggleMenuHandler = () => {
    dispatch(toggleMenu())
  }

  return (
    <div className='grid grid-flow-col p-5 shadow items-center justify-between'>
      <div className='flex col-span-1 items-center'>
        <img
          alt='menu'
          src='https://png.pngtree.com/element_our/20190601/ourmid/pngtree-menu-icon-image_1344445.jpg'
          className='h-6 mx-5 cursor-pointer'
          onClick={() => toggleMenuHandler()}
        />
        <a href='/'>
          <img
            alt='youtube-logo'
            src='https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/YouTube_Logo_2017.svg/1280px-YouTube_Logo_2017.svg.png'
            className='w-30 h-6'
          />
        </a>
      </div>

      <div className='col-span-10 flex justify-center'>
        <div className='relative w-1/2'>
          <div className='flex w-full'>
            <input
              type='text'
              className='w-full rounded-l-full border border-black px-5 py-2'
              placeholder='Search'
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setShowSuggestions(true)}
              onBlur={() => setShowSuggestions(false)}
            />
            <button className='rounded-r-full border border-black px-5 py-2 bg-gray-100'>
              🔎
            </button>
          </div>

          {showSuggestioons && (
            <div className='absolute top-full left-0 bg-white w-full py-2 mt-1 rounded-lg shadow z-10'>
              <ul>
                {suggestions.map((s, i) => (
                  <li key={i} className='py-2 m-2 shadow-sm hover:bg-gray-100'>
                    🔎 {s}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      <div className='col-span-1'>
        <img
          alt='user'
          src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRc5RoohZ-Qra7bGP-hiK3dL8yyNZum2nc958IOTmIdyA&s=10'
          className='h-8'
        />
      </div>
    </div>
  )
}

export default Head


/*
if cache present
 - just update
else m
 - make aPI call
 - update the cache

*/
