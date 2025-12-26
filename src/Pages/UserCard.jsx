import React from "react";
import { Navigate, useNavigate } from "react-router";


const UserCard = ({ elem }) => {

  const images = {
    image1 : "https://imgs.search.brave.com/0fuLsFNubqCTIlp8U2kE8tzbxoKFQUZD7TsnDUqQ2jw/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzL2Y0LzVk/L2YxL2Y0NWRmMTcy/ZTM5ODRhMTFkNjVm/ODc0ZTM1OTRiMDdj/LmpwZw",
    image2:"https://imgs.search.brave.com/zn5CPYqGxqiV4UVoJHL3Ta1Y1Utr-wOJAajZOTo9byU/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzBjLzE0/LzQ2LzBjMTQ0NjY3/YjM4NzhlZTNjYjcz/MTZlMjA4MWYxNzRh/LmpwZw",
    image3:"https://imgs.search.brave.com/D6OUkdsJduaZ_MnBM4BAgyaODTAQRMTBxsATi7ahmXg/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWcu/ZnJlZXBpay5jb20v/ZnJlZS1waG90by95/b3VuZy1tYW4tY2Fz/dWFsLW91dGZpdC1w/b3NpbmdfMjMtMjE0/ODI0ODQ3Ny5qcGc_/c2VtdD1haXNfaHli/cmlkJnc9NzQwJnE9/ODA",
    image4:"https://imgs.search.brave.com/XvpNCHuWv6VT7FnKJBB9TEyDBUViY82_Qlmq9bEHTmw/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWcu/ZnJlZXBpay5jb20v/cHJlbWl1bS1waG90/by9oYW5kc29tZS1m/YXNoaW9uLW1vZGVs/LWluY2FzdWFsLXN3/ZWF0ZXItamVhbnMt/bWFsZS1kcmVzcy13/aXRoLWNvc3R1bWUt/YmVpZ2UtbGlmZXN0/eWxlLW1lbnMtcG9y/dHJhaXQtZmFzaGlv/bi1tYWxlLWJhY2tn/cm91bmQtbGlmZXN0/eWxlLXBvcnRyYWl0/LWNvbWZvcnRhYmxl/LWZhc2hpb24tbG9v/a18xNzE5NjUtNDIz/ODkuanBnP3NlbXQ9/YWlzX2h5YnJpZCZ3/PTc0MCZxPTgw",
    image5:"",
    image6:"",
    image7:"https://imgs.search.brave.com/79qxOijuAoQ0ntR1s6z5Lo_-TYQcb3TC1Dp-_2YcvTc/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90NC5m/dGNkbi5uZXQvanBn/LzAxLzAxLzI1LzUx/LzM2MF9GXzEwMTI1/NTE4N19kdVVraTc4/ekJmTHE5Tzk5MGZN/aXF3bTYxOHU0OHBx/Yy5qcGc",
    image8:"https://imgs.search.brave.com/NKAKEBbwsp2dNaZzGY1gEw8juDpfXkd4QAbBdJHfwyU/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/YXBldG9nZW50bGVt/YW4uY29tL3dwLWNv/bnRlbnQvdXBsb2Fk/cy8yMDI1LzA5L0Jh/c2ljc0JyYW5kc01h/aW4tNDUweDM0MC5q/cGc",
    image9:"https://imgs.search.brave.com/cjpj4zDqyApe_lf7A5kCNxEn0SXyYtbuiOZB8-Akanc/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWcu/ZnJlZXBpay5jb20v/ZnJlZS1waG90by9i/ZWF1dGlmdWwtbWFs/ZS1tb2RlbC1zaGFk/b3dfMjMtMjE0ODc2/MDcyMS5qcGc_c2Vt/dD1haXNfaHlicmlk/Jnc9NzQwJnE9ODA",
    image10:"https://imgs.search.brave.com/5-GvTQ0xQuNQxh9nHbRGvcWiD5bQJeZeAugCMHHiWLs/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvNTM2/OTg4Mzk2L3Bob3Rv/L2NvbmZpZGVudC1t/YW4taW4tYmx1ZS1z/d2VhdGVyLXBvcnRy/YWl0LndlYnA_YT0x/JmI9MSZzPTYxMng2/MTImdz0wJms9MjAm/Yz1oa0haQmZ3ZmZ1/Zm11SS1mVURQZGU5/V2N3WEtqOElmRVls/TGRFNW9kZnQwPQ"
  }

  const navigate = useNavigate()
  return (
    <div className="bg-white shadow-md hover:shadow-xl p-6 transition duration-300 border border-gray-100 rounded-xl flex flex-col items-center text-center">
      <img
        src={elem?.image || "https://imgs.search.brave.com/rwE-hC6ESt3hBJZhImPkb-KvU26bLDKVe-OKv1y50-M/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzE0LzQz/LzU1LzE0NDM1NWQ3/YjM2YzVmNjQ2NDM1/NDIzNzk4MjgxY2U5/LmpwZw"} 
        alt={elem?.name?.firstname}
        className="w-24 h-24 rounded-full object-cover border-4 border-gray-200 mb-4"
      />

      <h1 className="text-lg font-semibold text-gray-800 capitalize">
        {elem?.name?.firstname} {elem?.name?.lastname}
      </h1>
      <p className="text-gray-500 text-sm">{elem?.email}</p>

      <div className="mt-3 space-y-1 text-gray-600 text-sm">
        {elem?.phone && <p>📞 {elem.phone}</p>}
        {elem?.address && (
          <p>
            📍 {elem.address.city}, {elem.address.country || "India"}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-3 mt-5 w-full">
        <button onClick={()=>navigate(`/home/users/details/${elem.id}`)} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm">
          View Profile
        </button>
        <button className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm">
          Remove
        </button>
      </div>
    </div>
  );
};

export default UserCard;
