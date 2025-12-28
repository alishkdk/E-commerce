import { Plus, ShoppingCart, Star } from 'lucide-react'
import React from 'react'
import Card from '../Card/page';

const products= [
  {
    id: 1,
    title: "Chicken Burger",
    category: "Fast Food",
    price: 250,
    rating: 4.5,
    image:
      "https://images.unsplash.com/photo-1550547660-d9450f859349",
  },
  {
    id: 2,
    title: "Veg Pizza",
    category: "Pizza",
    price: 550,
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3",
  },
  {
    id: 3,
    title: "Chicken Momo",
    category: "Nepali",
    price: 180,
    rating: 4.3,
    image:
      "https://raw.githubusercontent.com/hdpngworld/HPW/main/uploads/652ab95041b31-momos%20images%20hd%20png.png",
  },
  {
    id: 4,
    title: "French Fries",
    category: "Fast Food",
    price: 150,
    rating: 4.1,
    image:
      "https://static.vecteezy.com/system/resources/thumbnails/036/290/866/small_2x/ai-generated-french-fries-with-dipping-sauce-on-a-transparent-background-ai-png.png",
  },
  {
    id: 5,
    title: "Cheese Sandwich",
    category: "Snacks",
    price: 220,
    rating: 4.0,
    image:
      "https://images.unsplash.com/photo-1528735602780-2552fd46c7af",
  },
  {
    id: 6,
    title: "Grilled Chicken",
    category: "Main Course",
    price: 650,
    rating: 4.8,
    image:
      "https://static.vecteezy.com/system/resources/thumbnails/021/665/568/small/delicious-grilled-chicken-cutout-png.png",
  },
  {
    id: 7,
    title: "Pasta Alfredo",
    category: "Pasta",
    price: 480,
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1525755662778-989d0524087e",
  },
  {
    id: 8,
    title: "Veg Chowmein",
    category: "Chinese",
    price: 200,
    rating: 4.2,
    image:
      "https://thumbs.dreamstime.com/b/delicious-masala-chowmein-noodles-tossed-fresh-vegetables-prepared-pristine-white-background-vibrant-culinary-394465489.jpg",
  },
  {
    id: 9,
    title: "Chicken Wrap",
    category: "Fast Food",
    price: 320,
    rating: 4.4,
    image:
      "https://images.unsplash.com/photo-1617196038437-26b4f5b3e6aa",
  },
  {
    id: 10,
    title: "Chocolate Cake",
    category: "Dessert",
    price: 400,
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1601979031925-424e53b6caaa",
  }
];

const Productcard = () => {
  return (
      <div className="flex gap-4 overflow-x-auto p-4 scrollbar-thin scrollbar-thumb-gray-300">
      {products.map(item => (
        <Card key={item.id} item={item} />
      ))}
    </div>
    
  )
}

export default Productcard