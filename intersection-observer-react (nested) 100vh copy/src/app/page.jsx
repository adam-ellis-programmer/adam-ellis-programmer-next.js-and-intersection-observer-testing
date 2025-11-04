'use client'
import { useEffect, useState } from 'react'
import { travelImages } from '@/data/images'
import LazyImage from '@/components/LazyImage'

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
