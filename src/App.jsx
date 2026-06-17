import { useState } from "react";
import FoodCard from "./Component/FoodCard";
import Cart from "./Component/Cart";
import foodItems from "./Component/foodData";

export default function App() {
  const [cart, setCart] = useState([]);

  const handleAdd = (item) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.id === item.id);
      if (existing) {
        return prev.map((c) => c.id === item.id ? { ...c, qty: c.qty + 1 } : c);
      }
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const handleIncrease = (id) => {
    setCart((prev) =>
      prev.map((c) => c.id === id ? { ...c, qty: c.qty + 1 } : c)
    );
  };

  const handleDecrease = (id) => {
    setCart((prev) =>
      prev
        .map((c) => c.id === id ? { ...c, qty: c.qty - 1 } : c)
        .filter((c) => c.qty > 0)
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-12">
      <div className="text-center mb-10">
        <p className="text-orange-500 font-bold tracking-widest text-sm mb-2">FAST DELIVERY</p>
        <h1 className="text-4xl font-extrabold text-gray-900 mb-3">Order your favourite meals</h1>
        <p className="text-gray-500 text-base">
          Choose from fresh burgers, pizza, bowls, and chef-made meals delivered straight to your door.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {foodItems.map((item) => (
          <FoodCard key={item.id} item={item} onAdd={handleAdd} />
        ))}
      </div>

      <Cart cart={cart} onIncrease={handleIncrease} onDecrease={handleDecrease} />
    </div>
  );
}