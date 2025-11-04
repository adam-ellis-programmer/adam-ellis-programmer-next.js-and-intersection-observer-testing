'use client'
import { useEffect, useState } from 'react'
import { travelImages } from '@/data/images'

export default function Home() {
  const [idTrack, setIdTrack] = useState(null)

  useEffect(() => {
    const options = {
      root: null,
      rootMargin: '0px',
      scrollMargin: '0px',
      threshold: 0.5,
    }

    const callback = (entries, observer) => {
      entries.forEach((entry) => {
        const tempImg = new Image()
        if (entry.isIntersecting) {
          const mainImg = entry.target

          tempImg.onload = () => {
            const placeHolder =
              mainImg.parentElement.querySelector('.overlay-test')
            mainImg.src = tempImg.src
            placeHolder.style.display = 'none'
            mainImg.classList.add('loaded')
          }

          tempImg.src = mainImg.getAttribute('data-url')
        }

        // Each entry describes an intersection change for one observed
        // target element:
        //   entry.boundingClientRect
        //   entry.intersectionRatio
        //   entry.intersectionRect
        //   entry.isIntersecting
        //   entry.rootBounds
        //   entry.target
        //   entry.time
      })
    }

    const observer = new IntersectionObserver(callback, options)

    document.querySelectorAll('.main-img').forEach((img) => {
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
            <div
              id='overlay'
              className=' overlay-test  z-100  absolute top-0 bottom-0 left-0 right-0 flex justify-center items-center text-4xl text-white tracking-[3rem] rounded-2xl'
            >
              loading
            </div>
            <img
              className='h-full w-full object-center object-cover rounded-xl test main-img '
              data-url={item.url}
              id={item.id}
            />
          </li>
        ))}
      </ul>
    </div>
  )
}
