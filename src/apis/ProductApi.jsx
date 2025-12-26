import { axiosInstance } from "../config/axiosInstance";

export const getProductData = async () => {
  try {
    let res2 = await axiosInstance.get("/products");

    if (res2) {
      return res2.data;
    }
  } catch (error) {
    console.log("error in api ", error);
  }
};
