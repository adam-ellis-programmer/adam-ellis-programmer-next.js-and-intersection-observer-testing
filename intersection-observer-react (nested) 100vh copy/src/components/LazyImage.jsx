import React, { useEffect, useRef, useState } from 'react'

// instead of looping with a query select all
// we use useRef() to the already rendered items
// useRef is referencing the image
const LazyImage = ({ item }) => {
  // component based Architecture (each componetne has its own IMAGE and STATE)
  const [isVisible, setIsVisible] = useState(false)
  const imgRef = useRef(null)

  useEffect(() => {
    const options = {
      root: null,
      rootMargin: '0px',
      scrollMargin: '0px',
      threshold: 0.2,
    }

    const callback = (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          console.log(entry)
          setIsVisible(true)
          observer.unobserve(entry.target)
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

    if (imgRef.current) observer.observe(imgRef.current)

    // already in a loop so no need for forEach pattern

    return () => {
      if (imgRef.current) observer.unobserve(imgRef.current)
    }
  }, [])

  return (
    <li ref={imgRef} className='h-screen relative rounded-2xl mb-5'>
      {!isVisible && (
        <div className='animate-pulse absolute text-3xl left-0 w-full h-full bg-[#4e5e6b8d] flex justify-center items-center mb-3 rounded-2xl'>
          loading
        </div>
      )}
      {isVisible && (
        <img
          className='w-full h-full object-center object-cover rounded-2xl'
          src={item.url}
          alt=''
        />
      )}
    </li>
  )
}

export default LazyImage
