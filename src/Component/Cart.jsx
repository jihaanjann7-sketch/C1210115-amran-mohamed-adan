export default function Cart({ cart, onIncrease, onDecrease }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  if (cart.length === 0) return null;

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 w-full max-w-md mx-auto mt-8">
      {cart.map((item) => (
        <div
          key={item.id}
          className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0"
        >
          <span className="text-gray-800 font-medium text-sm">{item.name}</span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => onDecrease(item.id)}
              className="w-7 h-7 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-gray-100 transition"
            >
              −
            </button>
            <span className="w-5 text-center text-sm font-semibold">{item.qty}</span>
            <button
              onClick={() => onIncrease(item.id)}
              className="w-7 h-7 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-gray-100 transition"
            >
              +
            </button>
            <span className="text-green-500 font-bold text-sm w-16 text-right">
              ${(item.price * item.qty).toFixed(2)}
            </span>
          </div>
        </div>
      ))}

      <div className="flex justify-between items-center pt-4">
        <span className="font-bold text-gray-900">Total</span>
        <span className="font-bold text-gray-900 text-lg">${total.toFixed(2)}</span>
      </div>

      <button className="mt-4 w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded-full transition">
        Checkout
      </button>
    </div>
  );
}