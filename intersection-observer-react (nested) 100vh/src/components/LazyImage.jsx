'use client'
import React, { useEffect, useRef, useState } from 'react'

const LazyImage = ({ item }) => {
  // component based Architecture (each componetne has its own IMAGE and STATE)
  //
  const [isVisible, setIsVisible] = useState(false)
  const imgRef = useRef(null)
  //
  // Each useEffect creates a closure that captures that specific component's setIsVisible:

  // ❌ This would be global (all components share it)
  // let globalIsVisible = false

  /**
   *  ✅ Each <LazyImage> component instance has its own state
   *  ✅ Each instance creates its own observer
   *  ✅ Each observer watches its own ref (its own <li> element)
   *  ✅ When that specific <li> intersects, only that instance's setIsVisible is called
   *  ✅ No IDs needed - React handles instance isolation automatically!
   *
   *  This is the beauty of component-based architecture!
   */

  /**



  * Why the Difference?
  * 
  * Vanilla JS:

  * Images exist from the start (in HTML)
  * You observe the <img> elements directly
  * You swap the src attribute when visible

  * React:

  * Images DON'T exist yet (conditional rendering)
  * You observe the parent container instead
  * You trigger React to create the <img> element when visible
  * 
  * 
  * 
   */

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
            observer.unobserve(entry.target) // stop observing once loaded
          }
        })
      },
      {
        root: null, // viewport
        rootMargin: '0px',
        threshold: 0.2, // 20% of the image visible triggers load
      }
    )

    if (imgRef.current) observer.observe(imgRef.current)

    return () => {
      if (imgRef.current) observer.unobserve(imgRef.current)
    }
  }, [])

  // in vanilla javaScript we place the ref on the actual image element
  // in form of the query selector all ?

  return (
    <li
      ref={imgRef}
      className='h-screen mb-8 shadow-md rounded-lg relative overflow-hidden'
    >
      {!isVisible && (
        <div className='text-4xl rounded-lg text-white h-full w-full bg-[#5d777e] absolute top-0 left-0 flex items-center justify-center'>
          loading
        </div>
      )}

      {isVisible && (
        <img
          className='main-img h-full object-center object-cover rounded-lg w-full'
          src={item.url}
          alt={item.alt || 'travel image'}
        />
      )}
    </li>
  )
}

export default LazyImage
