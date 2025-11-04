'use client'
import { useEffect, useState } from 'react'
import { travelImages } from '@/data/images'

export default function Home() {
  const [idTrack, setIdTrack] = useState(null)

  useEffect(() => {
    const callback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          console.log('Image in view:', parseInt(entry.target.id))
          setIdTrack(parseInt(entry.target.id))
        }
      })
    }

    const observer = new IntersectionObserver(callback, {
      root: null,
      rootMargin: '0px',
      threshold: 0.5,
    })

    // Why can we use selector all here but not in a nested component ?
    document.querySelectorAll('.test').forEach((img) => {
      observer.observe(img)
    })

    return () => {
      observer.disconnect()
    }
  }, [])

  return (
    <div className='max-w-[700px] mx-auto'>
      <ul>
        {travelImages.map((item, i) => (
          <li className='w-full h-screen mb-2 relative' key={i}>
            {/* ✅ Compare with item.id instead of i */}
            {idTrack === item.id && (
              <div className='absolute z-20 text-center w-full top-10 text-2xl font-bold text-white bg-black/50 py-2'>
                hello
              </div>
            )}
            <div className='bg-blue-400 absolute top-0 bottom-0 left-0 right-0 flex justify-center items-center text-4xl text-white tracking-[3rem] rounded-2xl'>
              loading
            </div>
            <img
              className='h-full w-full object-center object-cover rounded-xl test'
              src={item.url}
              id={item.id}
              alt={item.description}
            />
          </li>
        ))}
      </ul>
    </div>
  )
}
