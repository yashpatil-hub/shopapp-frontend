import { toast } from "react-hot-toast";
import { add, remove } from "../redux/Slices/cartSlice";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";


const Product = ({ product }) => {
  const { cart } = useSelector((state) => state);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const addToCart = () => {
    dispatch(add(product));
    toast.success("Item Added To Cart");
  };

  const removeFromCart = () => {
    dispatch(remove(product.id));
    toast.error("Item Removed From Cart");
  };

  const viewProductDetail = () => {
    navigate(`/product/${product.id}`);
  };

  // Get category color
  const getCategoryColor = (category) => {
    const colors = {
      "men's clothing": "bg-blue-500",
      "women's clothing": "bg-pink-500",
      jewelery: "bg-purple-500",
      electronics: "bg-indigo-500",
    };
    return colors[category] || "bg-gray-500";
  };

  return (
    <div className="group relative flex flex-col bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden transform hover:-translate-y-2">
      {/* Category Badge */}
      <div className="absolute top-3 left-3 z-10">
        <span
          className={`${getCategoryColor(
            product.category
          )} text-white text-xs font-semibold px-3 py-1 rounded-full shadow-lg`}
        >
          {product.category}
        </span>
      </div>

      {/* Rating Badge */}
      <div className="absolute top-3 right-3 z-10 bg-yellow-400 text-gray-800 text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1 shadow-lg">
        <span>⭐</span>
        <span>{product.rating.rate}</span>
      </div>

      {/* Image Section (updated to use proxied URL) */}
      <div
        onClick={viewProductDetail}
        className="relative h-64 bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-6 cursor-pointer overflow-hidden group"
      >
        <img
          src={product.image}
          alt={product.title}
          className="h-full w-full object-contain transform group-hover:scale-110 transition-transform duration-500"
        />
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>

      {/* Content Section */}
      <div className="p-5 flex flex-col flex-grow">
        {/* Title */}
        <h3
          onClick={viewProductDetail}
          className="text-gray-800 font-bold text-lg mb-2 line-clamp-2 cursor-pointer hover:text-purple-600 transition-colors min-h-[56px]"
        >
          {product.title}
        </h3>

        {/* Description */}
        <p className="text-gray-500 text-sm mb-4 line-clamp-2 flex-grow">
          {product.description}
        </p>

        {/* Price and Action */}
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
          <div className="flex flex-col">
            <span className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600">
              ${product.price}
            </span>
            <span className="text-xs text-gray-400">
              {product.rating.count} reviews
            </span>
          </div>

          {cart.some((p) => p.id === product.id) ? (
            <button
              onClick={removeFromCart}
              className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-4 py-2 rounded-full font-semibold text-sm hover:shadow-lg transform hover:scale-105 transition-all duration-300"
            >
              Remove
            </button>
          ) : (
            <button
              onClick={addToCart}
              className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-2 rounded-full font-semibold text-sm hover:shadow-lg transform hover:scale-105 transition-all duration-300"
            >
              Add to Cart
            </button>
          )}
        </div>

        {/* Quick View Button */}
        <button
          onClick={viewProductDetail}
          className="mt-3 w-full border-2 border-purple-200 text-purple-600 py-2 rounded-full font-semibold text-sm hover:bg-purple-50 transition-all duration-300"
        >
          View Details
        </button>
      </div>
    </div>
  );
};

export default Product;
