'use client'
import { useEffect, useState } from 'react'
import { travelImages } from '@/data/images'
import LazyImage from '@/components/LazyImage'

// const [visibleImages, setVisibleImages] = useState(
//   new Array(travelImages.length).fill(false)
// )

export default function Home() {
  return (
    <div className='max-w-[700px] mx-auto'>
      <ul className=''>
        {travelImages.map((item, i) => {
          return <LazyImage key={i} item={item} />
        })}
      </ul>
    </div>
  )
}
