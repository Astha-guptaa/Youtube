import React, { useMemo } from 'react'
import { nthPrime } from '../utils/helper'
import { useState } from 'react'

const Demo = () => {
  const [prime, setPrime] = useState(0)
  const [isDarkTheme, setDarkTheme] = useState(false)

  const memoPrime = useMemo(() => nthPrime(prime), [prime])

  return (
    <div
      className={
        'w-96 h-96 border border-black p-2 my-5 ' + (isDarkTheme && 'bg-black')
      }
    >
      <button
        className={
          'border bg-green-300 px-2 ' +
          (isDarkTheme && 'text-white bg-red-700')
        }
        onClick={() => setDarkTheme(!isDarkTheme)}
      >
        {isDarkTheme ? '☀' : '☾'}
      </button>
      <div className='m-4'>
        <h1 className={'font-bold ' + (isDarkTheme && 'text-white')}>
          Number - {prime}
        </h1>
        <input
          className={'border border-black px-1'}
          type='text'
          value={prime}
          onChange={(e) => setPrime(e.target.value)}
        />

        <h2 className={'font-bold ' + (isDarkTheme && 'text-white')}>
          Nth Prime number: {memoPrime}
        </h2>
      </div>
    </div>
  )
}

export default Demo
