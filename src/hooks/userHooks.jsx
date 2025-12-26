import { useQuery } from "@tanstack/react-query";
import { getUserData } from "../apis/userApi";


export const fetchUserData = () => {
  return useQuery({
   queryKey: ["users"],
    queryFn : getUserData,

  });
};
