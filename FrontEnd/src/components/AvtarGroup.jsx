import React from 'react'

const AvtarGroup = ({avatars,maxVisible=3}) => {
  return (
    <div className='flex items-center'>
        {avatars.slice(0,maxVisible).map((item,index)=>(
            <img key={index} src={item} alt={`Avtar-${index+1}`} className='h-10 w-10 rounded-full border-2 border-gray-400 -ml-3 first:ml-0 first:z-10 ' />
        ))}

        {
            avatars.length> maxVisible && (
                <p className='font-semibold text-blue-500'>+ {avatars.length-maxVisible} more</p>
            )
        }
      
    </div>
  )
}

export default AvtarGroup
