import React, { useState } from 'react'
import { AiFillDelete } from 'react-icons/ai';
import { ImAttachment } from "react-icons/im";
import { IoMdAddCircle } from 'react-icons/io';

const Addattachement = ({addattachment,setaddattchments}) => {

    const [option,setOption]=useState("")

    const handleAddOption=()=>{
        if(option.trim() !==""){
            setaddattchments([...addattachment,option.trim()])
            setOption("")
        }
    }

    const handleDeleteOption=(index)=>{
        const updatedArray=addattachment.filter((_,i)=>i !==index)
        setaddattchments(updatedArray)
    }


  return (
    <div>
        {addattachment.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between bg-gray-50 border-gray-100 px-3 py-2 rounded-md mb-3 mt-2"
                >
                    <div className='flex-1 flex items-center gap-3 border border-gray-100'>
                        <ImAttachment className='text-gray-400'/>
                        <p className='text-sm text-black'>{item}</p>
                    </div>


                  <button
                    type="button"
                    className="cursor-pointer"
                    onClick={() => handleDeleteOption(index)}
                  >
                    <AiFillDelete className="text-red-600 text-md" />
                  </button>
                </div>
              ))}

              <div className="flex items-center border border-gray-300 bg-white px-3">
  <ImAttachment className="text-gray-500 mr-2" />
  <input
    type="text"
    placeholder="Add File Link"
    value={option}
    onChange={(e) => setOption(e.target.value)}
    className="py-2 w-full outline-none"
  />
</div>

      <div className="flex justify-end mt-2">
              <button
                type="button"
                onClick={handleAddOption}
                className="bg-blue-500 px-3 py-2 text-white hover:bg-blue-600 flex items-center gap-2 rounded-md"
              >
                <IoMdAddCircle />
                <span>ADD ATTACHMENT</span>
              </button>
            </div>
      
    </div>
  )
}

export default Addattachement
