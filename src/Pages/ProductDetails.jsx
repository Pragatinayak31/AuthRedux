import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
import { axiosInstance } from "../config/axiosInstance";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../Features/CartSlice";
import { toast } from "react-toastify";

const ProductDetails = ({ elem }) => {
  // const selector = useSelector((state)=>state.items)

  const dispatch = useDispatch();
  const { id } = useParams();

  const navigate = useNavigate();

  const [product, setProduct] = useState({});

  const fetchProductDetails = async () => {
    try {
      let res = await axiosInstance.get(`/products/${id}`);
      if (res) {
        setProduct(res.data);
      }
    } catch (error) {
      console.log("No details available", error);
    }
  };

  useEffect(() => {
    fetchProductDetails();
  }, [id]);

  const addItems = (data) => {
    dispatch(addToCart(data));
    navigate(`/home/products/cart/${id}`)
    toast.success("Item added...")
  };

  return (
    <div>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex flex-col  items-start gap-10 p-8">
        {/* 🖼️ Product Image Section */}
        <div className="w-full  flex flex-col items-center bg-white  shadow-lg p-6 border border-gray-200">
          <img
            src={product.image}
            alt="Product"
            className="w-100 h-100 object-contain  mb-4 transition-transform duration-300 hover:scale-105"
          />
        </div>

        {/* 🧾 Product Info Section */}
        <div className="w-full space-y-6 bg-white rounded-2xl shadow-lg p-8 border border-gray-200">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold text-gray-900">{product.name}</h1>
            <span className="bg-green-100 text-green-700 text-sm font-medium px-3 py-1 rounded-full">
              In Stock
            </span>
          </div>

          <h2 className="text-2xl font-semibold text-green-600">
            {product.price}
          </h2>

          {/* ⭐ Rating */}
          <div className="flex items-center gap-2">
            <span className="text-yellow-500 text-xl">★★★★☆</span>
            <span className="text-gray-600 text-sm">(120 reviews)</span>
          </div>

          <p className="text-gray-600 leading-relaxed">{product.description}</p>

          {/* 🛒 Actions */}
          <div className="flex flex-col sm:flex-row gap-4 mt-6">
            <button onClick={()=>addItems(product)} className="bg-gray-900 hover:bg-black text-white px-6 py-2 font-medium shadow-md transition">
              🛒 Add to Cart
            </button>
            <button className="bg-yellow-400 hover:bg-yellow-500 text-black px-6 py-2 font-medium shadow-md transition">
              ⚡ Buy Now
            </button>
            <button
              onClick={() => navigate("/home/products")}
              className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-2 rounded-lg shadow-md transition"
            >
              Go Back
            </button>
          </div>

          {/* 🚚 Delivery Options */}
          <div className="bg-gray-50 border border-gray-300  p-4 mt-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Delivery Options
            </h3>
            <input
              type="text"
              placeholder="Enter your location"
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-gray-400 outline-none"
            />
            <p className="text-sm text-gray-500 mt-2">
              Estimated delivery: 3–5 business days
            </p>
          </div>
        </div>
        <div className="w-full bg-white mt-8 rounded-2xl shadow-lg p-8 border border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Experience premium craftsmanship and unmatched comfort with this
            jacket. Designed for those who love both fashion and functionality.
          </h2>
          <ul className="list-disc list-inside text-gray-700 leading-relaxed space-y-1">
            {product.description}
          </ul>
          <p className="mt-4 text-gray-600">
            sit amet consectetur adipisicing elit. Modi facilis delectus odio
            architecto obcaecati veniam, cum vitae? Debitis quas laboriosam a
            natus distinctio sequi repellendus impedit sed eligendi ullam non
            delectus eum assumenda error, animi, libero illum, sint dolorem
            nulla! Voluptatibus tenetur nulla veritatis corrupti non reiciendis
            rem, est, porro officia soluta nisi dolore minima vitae recusandae
            minus quam numquam. Libero nemo atque id minus consectetur eius
            fugiat ex velit beatae recusandae quae rem totam unde repellat error
            nesciunt eum rerum, repellendus vero laborum ipsam tempora
            explicabo! Omnis dicta cum, minima maiores cumque molestiae modi
            adipisci, rerum dolorum quas magni?
          </p>
        </div>
      </div>

      {/* 📝 Product Description */}
    </div>
  );
};

export default ProductDetails;
