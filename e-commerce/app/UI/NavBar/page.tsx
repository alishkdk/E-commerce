import { Search, ShoppingCart } from 'lucide-react'
import React from 'react'

const NavBar = () => {
    return(
     <nav className="sticky top-0 z-50 bg-white shadow-md">
    <div className="max-w-7xl mx-auto px-4">

<div className="flex items-center justify-between h-16">
    <div className="text-2xl font-bold text-orange-400">
        FoodMart
    </div>
<div className="hidden md:flex items-center w-1/2">
<input type='text' placeholder='Search products..' className='w-full px-4 py-2 border rounded-full focus:outline-none'>
</input>
<button className='bg-orange-400 px-4 py-2 rounded-full text-white'>
    <Search size={18}/>
</button>
</div>
<div className='hidden md:flex items-center gap-5'>
    <a href='' className='hover:text-orange-400'>Home</a>
    <a href='' className='hover:text-orange-400'>Shop</a>
    <a href='' className='hover:text-orange-400'>Order</a>
<div className='relative cursor-pointer'>
    <ShoppingCart size={22} />
    <span className='absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full'>3</span>
</div>
<button className='bg-orange-400 text-white px-4 py-1.5 rounded-lg'>Login
    </button> 
</div>
    </div>
    </div>
    </nav>

  )
}
    
export default NavBar