import React from 'react'
import ProductCard from '../ProductCard/page'
import Productcard from '../ProductCard/page';
import { Plus, ShoppingCart, Star } from 'lucide-react';




const Card = ({item}) => {
     const renderStars = (rating) => {
    return [1, 2, 3, 4, 5].map((star) => {
      const fillPercentage = Math.min(Math.max(rating - (star - 1), 0), 1) * 100;

      return (
        <span key={star} className="relative inline-block text-gray-300">
          ★
          <span
            className="absolute top-0 left-0 text-yellow-400 overflow-hidden"
            style={{ width: `${fillPercentage}%` }}
          >
            ★
          </span>
        </span>
      );
    });
  };

  return (
           <div className="bg-white border rounded-lg p-3 w-64 flex-shrink-0 hover:shadow-md">
      

      <img
        src={item.image}
        alt={item.title}
        className="h-38 w-full object-cover rounded-t-xl"
      />

      <div className="p-4">
        <h3 className="font-semibold text-lg truncate">
          {item.title}
        </h3>

    <div className="flex  gap-1 mt-1">{renderStars(item.rating)}</div>

        <p className="text-orange-400 text-xl font-bold mt-1">
          Rs.{item.price}
        </p>

        <button
         
          className="mt-3 w-full flex items-center justify-center gap-2 bg-orange-400 text-white py-2 rounded-lg hover:bg-orange-600"
        >
          <ShoppingCart size={15} />
          Add to Cart
        </button>
      </div>
    </div>
  )
}

export default Card