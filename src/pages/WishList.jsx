import React, { useState } from "react";
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { loadWishlist, removeFromWishlist } from "../utils/LocalStorage";

const WishList = () => {
  const [wishlist, setWishlist] = useState(()=> loadWishlist());
  const [sortOrder, setSortOrder] = useState("none");

  if(!wishlist.length) return <p>No Data Available...</p>

  const sortedItem = (() => {
    if (sortOrder === "price-asc") {
      return [...wishlist].sort((a, b) => a.price - b.price);
    } else if (sortOrder === "price-dsc") {
      return [...wishlist].sort((a, b) => b.price - a.price);
    } else {
      return wishlist;
    }
  })();
  const handleRemove = (id) => {
    // const existingList = JSON.parse(localStorage.getItem("wishlist"));
    // let updatedList = existingList.filter((p) => p.id !== id);
    // remove from local storage
    removeFromWishlist()
    // for ui instant update
    // setWishlist(updatedList);
    setWishlist(prev=>prev.filter(p=> p.id !== id))
    // localStorage.setItem("wishlist", JSON.stringify(updatedList));
  };

//   generate chart data
    const totalsByCategory = {}
    wishlist.forEach(product=>{
        const category = product.category
        totalsByCategory[category] = (totalsByCategory[category] || 0) + product.price
    })
    const chartData = Object.keys(totalsByCategory).map(category=> ({
        category,
        total: totalsByCategory[category]
    }))
    console.log(chartData)
  return (
    <div className="space-y-6">
      <div className="flex justify-between py-5 items-center">
        <h1 className="text-3xl font-semibold">
          Wishlist{" "}
          <span className="text-sm text-gray-600">
            ({sortedItem.length}) Products found
          </span>
        </h1>
        <label className="form-control w-full max-w-xs">
          <select
            className="select select-bordered"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option value="none">Sort by Price</option>
            <option value="price-asc">Low-&gt;High</option>
            <option value="price-dsc">High-&gt;Low</option>
          </select>
        </label>
      </div>
      <div className="space-y-3">
        {sortedItem.map((p) => (
          <div
            key={p.id}
            className="border-2 border-gray-300 p-3 flex justify-between items-center rounded-xl my-3"
          >
            <div className="flex gap-3">
              <img
                src={p.image}
                className="w-[100px] h-[100px] rounded-xl"
                alt=""
              />
              <div>
                <h2 className="font-bold">{p.name}</h2>
                <p className="text-lg font-semibold">${p.price}</p>
                <p className="text-sm">{p.category}</p>
              </div>
            </div>
            <button
              onClick={() => handleRemove(p.id)}
              className="btn btn-outline"
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      {/* charts */}
      <div className="space-y-3">
        <h3 className="text-xl font-bold">Wishlist Summary</h3>
        <div className="bg-base-100 border rounded-xl p-4 h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="category" />
              <YAxis/>
              <Tooltip />
              <Legend />
              <Bar
                dataKey="total"
                fill= "#82ca9d"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default WishList;
