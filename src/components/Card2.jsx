import React from 'react'
import image1 from '../assets/image1.avif'
import { RiDeleteBin6Line } from "react-icons/ri";
import { useDispatch } from 'react-redux';
import { RemoveItem } from '../redux/cardSlice';
import { quantityIncrement } from '../redux/cardSlice';
import { quantityDecrement } from '../redux/cardSlice';
import { toast } from 'react-toastify';

function Card2({id, name, image, price, quantity, variants}) {
   const dispatch = useDispatch();

   console.log(id);
  return (
 
    <div className='flex justify-between mt-5 p-2 shadow-lg rounded-lg mb-4'>
      <div className='flex items-start gap-5'>
        <div className='w-[25%] overflow-hidden'> 
            <img src={image} alt="food image" className='rounded-lg w-[100%] height-full object-cover block'/>
        </div>
        <div> 
            <div className='font-semibold text-md'>{name}</div>

            {variants?.portion && (
              <div className="text-sm text-gray-500 mt-1">
                Portion: <span className="font-semibold">{variants.portion}</span>
              </div>
            )}

            <div className='w-[100px] height-[50px] rounded-lg shadow-md bg-gray-100 flex justify-between items-center p-2 mt-2 border border-green-400'>
                <button className='w-[30px] h-full text-green-400 text-xl' onClick={() => dispatch(quantityDecrement(id))}>-</button>
                <span className='w-[30px] h-full text-center text-green-400 text-xl'>{quantity}</span>
                <button className='w-[30px] h-full text-green-400 text-xl' onClick={() => dispatch(quantityIncrement(id))}>+</button>
            </div>
        </div>
      </div>
      <div className='flex flex-col gap-5'>
        <span className='font-semibold text-green-400 text-lg'>${price}</span>
        <div className='flex justify-end items-center text-red-400 text-md font-semibold cursor-pointer' onClick={()=>
          { dispatch(RemoveItem(id))    
           toast.error(`${name} removed from cart!`)}
           }><RiDeleteBin6Line className='w-[22px] h-[22px]'/></div>
      </div>
    </div>
  )
}

export default Card2
