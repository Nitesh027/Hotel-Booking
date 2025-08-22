import React from 'react'
import { roomsDummyData } from '../assets/assets'
import HotelCard from './HotelCard'
import Title from './Title'
import { useNavigate } from 'react-router-dom'

const FeatureDestination = ()   => {
    const navigate=useNavigate()
  return (
<div className="flex flex-wrap items-center justify-center gap-6 mt-15 max-w-screen-xl mx-auto">
     <Title title="Featured Desitination"  subTitle="Discover our handpicked selection of exceptional properties around the world, offering unparalled luxury and unforgettable experience "/>
<div className='flex flex-wrap items-center justify-center gap-6 mt-20'>
  {roomsDummyData.slice(0,4).map((room,index)=>(
   <HotelCard key={room._id} room={room} index={index}/> 
  ))}
</div>
<button onClick={()=>{navigate('/rooms'); scrollTo(0,0)}} className='my-16 px-4 py-2 text-sm font-bold border border-gray-300 rounded-xl bg-white hover:bg-gray-50 transition-all cursor-pointer w-60 h-11 '>
   View All Destinations
</button>
</div>

  )
}
 
export default FeatureDestination