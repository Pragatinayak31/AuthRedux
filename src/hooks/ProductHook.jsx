import { useQuery } from "@tanstack/react-query";
import { getProductData } from "../apis/ProductApi";


export const fetchProductData = () => {
  return useQuery({
   queryKey: ["products"],
    queryFn : getProductData,

  });
};
