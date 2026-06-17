export default function FoodCard({ item, onAdd }) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm flex flex-col">
      
      <div className="relative">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-48 object-cover"
        />
        {item.popular && (
          <span className="absolute top-3 left-3 bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full">
            POPULAR
          </span>
        )}
      </div>

      
      <div className="px-4 pt-4 pb-2 flex flex-col gap-2">
        <div className="flex justify-between items-start">
          <h3 className="font-bold text-gray-900 text-base">{item.name}</h3>
          <span className="text-green-500 font-bold text-base ml-2 whitespace-nowrap">
            ${item.price.toFixed(2)}
          </span>
        </div>
        <p className="text-gray-500 text-sm leading-snug">{item.description}</p>
      </div>

     
      <div className="px-4 py-3 mt-auto border border-gray-100 rounded-b-2xl flex justify-between items-center">
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <span className="text-yellow-400">★</span>
          <span>{item.rating}</span>
          <span>{item.time}</span>
        </div>
        <button
          onClick={() => onAdd(item)}
          className="bg-gray-900 hover:bg-gray-700 text-white text-sm font-semibold px-5 py-2 rounded-full transition"
        >
          Add
        </button>
      </div>
    </div>
  );
}