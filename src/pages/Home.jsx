import React, { use } from 'react'
import Nav from '../components/Nav'
import Categories from '../Category'
import Card from '../components/Card'
import { food_items } from '../food'
import { useContext } from 'react'
import { dataContext } from '../context/UserContext'
import { RxCross1 } from "react-icons/rx";
import Card2 from '../components/Card2'
import { useSelector } from 'react-redux'
import { OpenCart } from '../redux/cardSlice'
import { CloseCart } from '../redux/cardSlice'
import { useDispatch } from 'react-redux'
import { toast } from 'react-toastify'

function Home() {

  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);
const showcart = useSelector((state) => state.cart.showcart);

let subtotal = items.reduce((total, item) => total + item.price * item.quantity, 0);
let deliveryFee = 5; // Example: 10% delivery fee
let taxes = subtotal * 0.05 / 100 ; // Example: 5% tax
let total = subtotal + deliveryFee + taxes;

  const {cat, setCat, input, activeCategory, setActiveCategory}= useContext(dataContext)

  function filter(category){
    if(category === "all"){
      setCat(food_items)
      return
    }
    else{
      const newcategory = food_items.filter((item)=> item.food_category === category)
       setCat(newcategory)
    }
    
  }


  return (
    <>
    <div className='bg-slate-200 w-full min-h-screen'>
      <Nav />

{!input ? (<div className="flex flex-wrap gap-4 justify-center">
  {Categories.map((item) => {
    const value = item.value.toLowerCase();

    return (
      <div
        key={item.id}
        onClick={() => {
          filter(value);
          setActiveCategory(value);
        }}
        className={`
          flex flex-col items-center justify-center
          m-4 p-4 w-[150px] h-[150px] rounded-lg
          shadow-lg cursor-pointer transition-all duration-200
          ${
            activeCategory === value
              ? 'bg-green-100'
              : 'bg-white hover:bg-green-100'
          }
        `}
      >
        <div
          className={`text-[40px] ${
            activeCategory === value ? 'text-green-600' : 'text-green-500'
          }`}
        >
          {item.icon}
        </div>

        <span className="mt-2 font-semibold text-lg">
          {item.name}
        </span>
      </div>
    );
  })}
</div>
):(null)}



   <div className='flex flex-wrap gap-5 justify-center mt-10'>
    { cat.map((food)=>(
      <Card 
      key={food.id }
      id={food.id}
      name={food.food_name}
      image={food.food_image}
      price={food.price}
      type={food.food_type}
      variants={food.variants}
      />
    ))}
    </div>


<div
  className={`fixed top-0 right-0 h-full w-full  md:w-[35vw] bg-white shadow-lg p-6
  transform transition-transform duration-300 ease-in-out
  ${showcart ? 'translate-x-0' : 'translate-x-full'}`}
>
  <header className="flex justify-between items-center">
    <span className="text-green-400 text-[18px] font-semibold">
      Order Items
    </span>

    <button
      onClick={() => dispatch(CloseCart())}
      className="text-green-400"
    >
      <RxCross1 className="text-2xl cursor-pointer" />
    </button>
  </header>

{items.length === 0 ? (
  <div className='w-full h-[80vh] flex justify-center items-center'>
    <span className='text-green-400 font-semibold text-[28px]'>Empty Cart</span>
  </div>
) : null}
<div className='w-full overflow-auto h-[20vh] md:h-[50vh] mt-4'>
  {items.map((item)=>(
    <Card2  key={item.id + item.variants?.portion} id={item.id}  name={item.name} price={item.price} image={item.image} quantity={item.quantity} variants={item.variants}/>
    ))}
</div>

  <footer className='absolute bottom-[20px] left-0 w-full p-4'>

{/* Subtotal */}
{ items.length === 0 ? null :
<div className='py-4 border-t-2 border-b-2 border-gray-400 mt-3 mb-3 flex flex-col gap-2'>
<div className='flex justify-between items-center'>
  <div className=' font-semibold text-lg'>Subtotal</div>
  <div className='text-green-400 text-lg font-semibold'>${subtotal.toFixed(2)}</div>
</div>
<div className='flex justify-between items-center'>
  <div className=' font-semibold  text-lg'>Delivery Fee</div> 
  <div className='text-green-400 text-lg font-semibold'>${deliveryFee.toFixed(2)}</div>
</div>
<div  className='flex justify-between items-center'>
  <div className='font-semibold  text-lg'>Taxes</div>
  <div className='text-green-400 text-lg font-semibold'>${taxes.toFixed(2)}</div>
</div>
</div>
}

    <div className='flex justify-between items-center'>
    <span className='text-green-400 text-xl text-[20px] font-semibold'>Total:</span>
    <span className='text-[20px] text-xl font-semibold text-green-400'>
       {items.length === 0 ? "$0.00" : `$${total.toFixed(2)}`}
    </span>
    </div>
    <button className='w-full bg-green-500 text-white
    p-2 mt-4 rounded-md' onClick={()=>toast.success('Order Placed')} >Checkout Now</button>
  </footer>
</div>

   </div>
    </>
  )
}

export default Home
