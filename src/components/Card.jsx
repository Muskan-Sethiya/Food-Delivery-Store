import React, { use } from 'react'
import image1 from '../assets/image1.avif'
import { LuLeafyGreen } from "react-icons/lu";
import { GiChicken } from "react-icons/gi";
import { useDispatch } from 'react-redux';
import { AddItem } from '../redux/cardSlice';
import { OpenCart, CloseCart } from '../redux/cardSlice';
import { toast } from 'react-toastify';
import {SelectVariant} from '../redux/cardSlice';
import { useSelector } from 'react-redux';

function Card({id, name, image, price, type, variants}) {
  let dispatch = useDispatch();
const selectedVariants = useSelector(
  (state) => state.cart.selectedVariants?.[id] || { portion: "Full" }
);

const portion = selectedVariants.portion;
const finalPrice = portion === "Half" ? price * 0.5 : price; // 25% off

  return (
    <>
    <div>
    <div className='w-[300px] h-[450px] bg-white p-3 rounded-lg flex flex-col gap-3 shadow-lg
    hover:shadow-xl hover:border-2 border-green-300 transition-all duration-300'>
    <div className='w-[100%] h-[60%] overflow-hidden rounded-lg '>
      <img src={image} alt="food" className='w-full h-[100%] object-cover' />
    </div>
    
    <div className='text-left font-semibold text-[20px]'>{name}</div>

   {variants ? (
  <div className="mb-2">
    {Object.keys(variants).map((variantKey) => (
      <div key={variantKey} className="mb-1">
        <span className="font-semibold capitalize">{variantKey}:</span>

        {variants[variantKey].map((option) => (
          <button
            key={option}
            onClick={() =>
              dispatch(
                SelectVariant({
                  productId: id,
                  variantType: variantKey,
                  option,
                })
              )
            }
            className={`ml-2 px-2 py-1 border rounded-md text-sm transition
              ${
                selectedVariants?.[variantKey] === option
                  ? "bg-green-500 text-white border-green-500"
                  : "bg-white text-green-500 border-green-400 hover:bg-green-100"
              }`}
          >
            {option}
          </button>
        ))}
      </div>
    ))}
  </div>
) : null}


    <div className='flex justify-between items-center text-green-500 text-lg '>
    <div className='font-bold'>${finalPrice}</div>
    <div className='flex items-center gap-2 font-semibold'>
      {type === "veg" ? <LuLeafyGreen/> : <GiChicken/>}<span>{type}</span></div>
    </div>
    <button
  className="w-full bg-green-500 text-white rounded-md p-2 mt-2 hover:bg-green-600 transition-all duration-300"
  onClick={() => {
    dispatch(AddItem({
      id,
      name,
      image,
      price:finalPrice,
      type,
      quantity: 1,
       variants: {
      portion: selectedVariants.portion, 
    },
    }));
    dispatch(OpenCart()); 
    toast.success(`${name} added to cart!`);
  }}
  
>
  Add to Cart
</button>

    </div>
    </div>
    </>
  )
}

export default Card
