import React from 'react'


// icons
import { IoSearchOutline } from "react-icons/io5";

type Props = {}

export default function HeaderSearch({}: Props) {
  return (
    <div>
        

        {/* input box */}
        <div className="bg-[#293445] flex items-center gap-2 px-3 py-2 rounded-md text-white      ">
            <IoSearchOutline />
            <input type="text" placeholder='Search somthing ...   ' className='   ' />
        </div>

        
    </div>
  )
}