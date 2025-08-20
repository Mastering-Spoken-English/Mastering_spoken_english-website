import React from 'react'

const VideoBox = ({image,title,description,rating,price}) => {
  return (
    <div className='p-3 bg-black/5 backdrop-blur-2xl shadow-2xl  rounded-2xl w-102  h-82'>
        <div className=' rounded-2xl '>
            <img src={image} alt="" className='rounded-2xl' />
        </div>
      <h1 className='text-xl font-semibold text-zinc-800 text-center'>{title}</h1>
      <p>{description}</p>
      <div className='flex justify-between'>
      <p>rating: <span className='font-bold'> {rating}</span></p>
        <p>price: <span className='font-bold'>{price}</span></p>
      </div>
    </div>
  )
}

export default VideoBox
