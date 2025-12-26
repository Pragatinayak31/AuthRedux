import { axiosInstance } from "../config/axiosInstance";

export const getUserData = async () => {
  try {
    let res = await axiosInstance.get("/users");

    if (res) {
      return res.data;
    }
  } catch (error) {
    console.log("error in api ", error);
  }
};
