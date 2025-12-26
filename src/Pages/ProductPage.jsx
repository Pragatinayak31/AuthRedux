import React from 'react'
import { fetchProductData } from '../hooks/ProductHook';
import ProductCard from "../Pages/ProductCard"

const ProductPage = () => {

  let {data , ispending , error} = fetchProductData()
  

  console.log(data);

  if (ispending) {
    return (
      <div className="flex justify-center items-center min-h-screen text-gray-600 text-lg">
        Loading product details...
      </div>
    );
  }
  
  return (
   <div className="gap-6">
      {data && data.length > 0 ? (
        data.map((elem) => <ProductCard key={elem.id} elem={elem} />)
      ) : (
        <p className="col-span-4 text-center text-gray-600">
          No Products found.
        </p>
      )}
    </div>
  )
}

export default ProductPage;