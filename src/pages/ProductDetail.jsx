import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { add, remove } from "../redux/Slices/cartSlice";
import { toast } from "react-hot-toast";
import Spinner from "../components/Spinner";
import { productsAPI } from "../services/api";


const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { cart } = useSelector((state) => state);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProduct() {
      setLoading(true);
      try {
        const response = await productsAPI.getById(id);
        setProduct(response.data);
      } catch (error) {
        console.error(error);
        toast.error("Failed to load product");
      }
      setLoading(false);
    }
    fetchProduct();
  }, [id]);

  const addToCart = () => {
    dispatch(add(product));
    toast.success("Item Added To Cart");
  };

  const removeFromCart = () => {
    dispatch(remove(product.id));
    toast.error("Item Removed From Cart");
  };

  const getCategoryColor = (category) => {
    const colors = {
      "men's clothing": "bg-blue-500",
      "women's clothing": "bg-pink-500",
      "jewelery": "bg-purple-500",
      "electronics": "bg-indigo-500",
    };
    return colors[category] || "bg-gray-500";
  };

  if (loading) {
    return <Spinner />;
  }

  if (!product) {
    return (
      <div className="min-h-[80vh] flex justify-center items-center">
        <p className="text-gray-700 text-xl">Product not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-7xl mx-auto px-6">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-purple-600 hover:text-purple-700 font-semibold mb-6 group"
        >
          <svg
            className="w-5 h-5 transform group-hover:-translate-x-1 transition-transform"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Back to Products
        </button>

        {/* Product Detail Card */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          <div className="grid md:grid-cols-2 gap-10 p-10">
            {/* Product Image */}
            <div className="relative">
              <div className="sticky top-24 bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-10 flex items-center justify-center">
                <img
                  src={product.image} // Wrapped here
                  alt={product.title}
                  className="max-h-[500px] w-auto object-contain transform hover:scale-110 transition-transform duration-500"
                />
              </div>
            </div>

            {/* Product Details */}
            <div className="flex flex-col">
              {/* Category Badge */}
              <span
                className={`${getCategoryColor(
                  product.category
                )} text-white text-sm font-semibold px-4 py-2 rounded-full w-fit mb-4`}
              >
                {product.category}
              </span>

              {/* Product Title */}
              <h1 className="text-4xl font-bold text-gray-800 mb-4">
                {product.title}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-2 bg-yellow-50 px-4 py-2 rounded-full">
                  <span className="text-yellow-500 text-xl">★</span>
                  <span className="font-bold text-gray-800">
                    {product.rating.rate}
                  </span>
                  <span className="text-gray-600">/ 5</span>
                </div>
                <span className="text-gray-600">
                  ({product.rating.count} reviews)
                </span>
              </div>

              {/* Price */}
              <div className="mb-8">
                <p className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600">
                  ${product.price}
                </p>
                <p className="text-green-600 font-semibold mt-2">
                  ✓ In Stock - Free Shipping
                </p>
              </div>

              {/* Description */}
              <div className="mb-8 pb-8 border-b">
                <h3 className="text-2xl font-bold text-gray-800 mb-4">
                  About this product
                </h3>
                <p className="text-gray-600 leading-relaxed text-lg">
                  {product.description}
                </p>
              </div>

              {/* Features */}
              <div className="mb-8 space-y-3">
                <div className="flex items-center gap-3 text-gray-700">
                  <svg
                    className="w-6 h-6 text-green-500"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>Free shipping on all orders</span>
                </div>
                <div className="flex items-center gap-3 text-gray-700">
                  <svg
                    className="w-6 h-6 text-green-500"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>30-day return policy</span>
                </div>
                <div className="flex items-center gap-3 text-gray-700">
                  <svg
                    className="w-6 h-6 text-green-500"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>Secure payment</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4">
                {cart.some((p) => p.id === product.id) ? (
                  <button
                    onClick={removeFromCart}
                    className="flex-1 bg-gradient-to-r from-red-500 to-pink-500 text-white py-4 rounded-xl font-bold text-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
                  >
                    Remove from Cart
                  </button>
                ) : (
                  <button
                    onClick={addToCart}
                    className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
                  >
                    Add to Cart
                  </button>
                )}
                <button
                  onClick={() => navigate("/cart")}
                  className="bg-white border-2 border-purple-600 text-purple-600 py-4 px-8 rounded-xl font-bold text-lg hover:bg-purple-50 transition-all duration-300"
                >
                  View Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
