import { AiFillDelete } from "react-icons/ai";
import { useDispatch } from "react-redux";
import { toast } from "react-hot-toast";
import { remove } from "../redux/Slices/cartSlice";
import { useNavigate } from "react-router-dom";


const CartItem = ({ item }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const removeFromCart = () => {
    dispatch(remove(item.id));
    toast.error("Item Removed From Cart");
  };

  const viewProduct = () => {
    navigate(`/product/${item.id}`);
  };

  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 p-6 group">
      <div className="flex gap-6">
        {/* Image Section */}
        <div
          onClick={viewProduct}
          className="w-32 h-32 flex-shrink-0 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-4 cursor-pointer overflow-hidden group-hover:scale-105 transition-transform duration-300"
        >
          <img
            src={item.image} // Wrapped here
            alt={item.title}
            className="w-full h-full object-contain"
          />
        </div>

        {/* Content Section */}
        <div className="flex-1 flex flex-col justify-between">
          {/* Title and Description */}
          <div>
            <h3
              onClick={viewProduct}
              className="text-xl font-bold text-gray-800 mb-2 cursor-pointer hover:text-purple-600 transition-colors line-clamp-1"
            >
              {item.title}
            </h3>
            <p className="text-gray-600 text-sm line-clamp-2 mb-3">
              {item.description}
            </p>

            {/* Category and Rating */}
            <div className="flex items-center gap-4 mb-3">
              <span className="bg-purple-100 text-purple-700 text-xs font-semibold px-3 py-1 rounded-full">
                {item.category}
              </span>
              <div className="flex items-center gap-1 text-sm">
                <span className="text-yellow-500">⭐</span>
                <span className="font-semibold text-gray-700">
                  {item.rating?.rate || "N/A"}
                </span>
              </div>
            </div>
          </div>

          {/* Price and Actions */}
          <div className="flex items-center justify-between pt-3 border-t border-gray-100">
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600">
                ${item.price}
              </span>
              <span className="text-xs text-gray-500">Price per item</span>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={viewProduct}
                className="border-2 border-purple-200 text-purple-600 px-4 py-2 rounded-full font-semibold text-sm hover:bg-purple-50 transition-all duration-300"
              >
                View Details
              </button>
              <button
                onClick={removeFromCart}
                className="bg-gradient-to-r from-red-500 to-pink-500 text-white p-3 rounded-full hover:shadow-lg transform hover:scale-110 transition-all duration-300 group"
                title="Remove from cart"
              >
                <AiFillDelete className="text-xl" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
