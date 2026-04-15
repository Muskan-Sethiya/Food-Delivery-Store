import React, { useEffect } from 'react'
import { MdFastfood } from "react-icons/md";
import { IoSearch } from "react-icons/io5";
import { FiShoppingBag } from "react-icons/fi";
import { useContext } from 'react';
import { dataContext } from '../context/UserContext';
import { food_items } from '../food';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { OpenCart } from '../redux/cardSlice';

function Nav() {
  const dispatch = useDispatch();
       const items = useSelector(state=> state.cart.items);

       const {input, setInput, cat, setCat}= useContext(dataContext);

      useEffect(() => {
        if (input.trim() === "") {
          setCat(food_items);
          return;
        }

        const filtered = food_items.filter((item) =>
          item.food_name.toLowerCase().includes(input.toLowerCase())
        );

        setCat(filtered);
      }, [input]);

  return (
    <div className='w-full h-[100px] px-8 flex
    justify-between items-center '>
      <div className='bg-white w-[60px] h-[60px] rounded-md  flex
      justify-center items-center mt-4  cursor-pointer shadow-xl'>
        <MdFastfood className='w-[30px] h-[30px] text-green-500' />
      </div>
        <form className='flex items-center shadow-md w-[50%] md:w-[70%]' onSubmit={(e)=>e.preventDefault()}>
               <button className='w-[50px] h-[50px] bg-green-500
                 rounded-s-md roun flex justify-center items-center
                 mt-6  cursor-pointer text-white'>
                        <IoSearch />
                </button>
                <input name='search' id='search' type="search" placeholder='Search for food' className='w-full h-[50px]
                rounded-e-md mt-6 p-2 outline-none border-none' onChange={(e) => setInput(e.target.value)} value={input} />
        </form>
    <div className='bg-white w-[60px] h-[60px] rounded-md  flex
      justify-center items-center mt-4  cursor-pointer shadow-xl relative' onClick={() => dispatch(OpenCart())}>
        <span className='absolute top-0 right-2 text-green-500 font-bold text-[18px]'>
          {items.map((item) => item.quantity).reduce((acc, curr) => acc + curr, 0)}
        </span>
      <FiShoppingBag className='w-[30px] h-[30px] text-green-500' />
      </div>
    </div>
  )
}

export default Nav
