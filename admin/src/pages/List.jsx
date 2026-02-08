import React, { useEffect, useState } from "react";
import "./List.css";

const List = () => {
  const [products, setProducts] = useState([]);

  // Fetch all products
  const fetchProducts = async () => {
    try {
      const res = await fetch("http://localhost:4000/api/product/list");
      const data = await res.json();

      if (data.success) {
        setProducts(data.products);
      }
    } catch (error) {
      console.log(error);
    }
  };

  // Delete product
  const deleteProduct = async (id) => {
    const confirmDelete = window.confirm("Delete this product?");
    if (!confirmDelete) return;

    try {
      const res = await fetch("http://localhost:4000/api/product/remove", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });

      const data = await res.json();

      if (data.success) {
        fetchProducts(); // refresh list
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="list">
      <h2>All Products List</h2>

      <div className="list-table">
        <div className="list-header">
          <p>Image</p>
          <p>Name</p>
          <p>Category</p>
          <p>Price</p>
          <p>Action</p>
        </div>

        {products.map((item) => (
          <div className="list-row" key={item._id}>
            <img src={item.image[0]} alt="" />
            <p>{item.name}</p>
            <p>{item.category}</p>
            <p>${item.price}</p>
            <button
              className="delete-btn"
              onClick={() => deleteProduct(item._id)}
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default List;
