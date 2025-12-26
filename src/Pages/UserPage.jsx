import React from "react";
import { fetchUserData } from "../hooks/userHooks";
import UserCard from "./UserCard";

const UserPage = () => {
  const { data, ispending, error } = fetchUserData();

  console.log(data);
  

  if (ispending) {
    return <p className="text-center text-gray-500">Loading...</p>;
  }

  if (error) {
    return <p className="text-center text-red-500">Failed to load users.</p>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {data && data.length > 0 ? (
        data.map((elem) => <UserCard key={elem.id} elem={elem} />)
      ) : (
        <p className="col-span-4 text-center text-gray-600">
          No users found.
        </p>
      )}
    </div>
  );
};

export default UserPage;
