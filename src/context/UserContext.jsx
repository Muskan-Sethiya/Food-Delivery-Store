import React, { useState } from 'react'
import { createContext } from 'react'
import { food_items } from '../food'

export const dataContext = createContext();

function UserContext({ children }) {
  const [cat, setCat]= useState(food_items)
    const [input, setInput]= useState("");
    const [showcart, setShowcart]= useState(false);
    const [activeCategory, setActiveCategory] = useState("all");
    const data={
        input,
        setInput,
        cat,
        setCat,
        showcart,
        setShowcart,
        activeCategory,
        setActiveCategory
    }

  return (
    <div>
    <dataContext.Provider value={data}>
          {children}
    </dataContext.Provider>
    </div>
  )
}

export default UserContext
