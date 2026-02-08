import React, { useState, useEffect } from "react";
import { assets } from "../assets/assets";
import "./Add.css";

const Add = () => {
  const [images, setImages] = useState([null, null, null, null]);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("Men");
  const [subCategory, setSubCategory] = useState("Topwear");
  const [bestseller, setBestseller] = useState(false);
  const [sizes, setSizes] = useState([]);

  const sizeOptions = {
    Topwear: ["S", "M", "L", "XL", "XXL"],
    Bottomwear: ["28", "30", "32", "34", "36"],
    Winterwear: ["S", "M", "L", "XL"],
  };

  useEffect(() => {
    setSizes([]);
  }, [subCategory]);

  const handleImageChange = (index, file) => {
    const updated = [...images];
    updated[index] = file;
    setImages(updated);
  };

  const toggleSize = (size) => {
    setSizes((prev) =>
      prev.includes(size)
        ? prev.filter((s) => s !== size)
        : [...prev, size]
    );
  };

  const handleBestsellerChange = () => {
    setBestseller((prev) => !prev);
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", name);
    formData.append("description", description);
    formData.append("price", price);
    formData.append("category", category);
    formData.append("subCategory", subCategory);
    formData.append("bestseller", bestseller.toString());
    formData.append("sizes", JSON.stringify(sizes));

    if (images[0]) formData.append("image1", images[0]);
    if (images[1]) formData.append("image2", images[1]);
    if (images[2]) formData.append("image3", images[2]);
    if (images[3]) formData.append("image4", images[3]);

    try {
      const res = await fetch("http://localhost:4000/api/product/add", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (data.success) {
        alert("Product added successfully ✅");
        setName("");
        setDescription("");
        setPrice("");
        setCategory("Men");
        setSubCategory("Topwear");
        setBestseller(false);
        setSizes([]);
        setImages([null, null, null, null]);
      } else {
        alert(data.message);
      }
    } catch (err) {
      console.error(err);
      alert("Server error ❌");
    }
  };

  return (
    <form className="add" onSubmit={onSubmitHandler}>
      <div className="add-section">
        <p className="section-title">Upload Image</p>
        <div className="upload-row">
          {images.map((img, index) => (
            <label className="upload-box" key={index}>
              <img
                src={img ? URL.createObjectURL(img) : assets.upload_area}
                alt=""
              />
              {!img && <p>Upload</p>}
              <input
                type="file"
                hidden
                accept="image/*"
                onChange={(e) =>
                  handleImageChange(index, e.target.files[0])
                }
              />
            </label>
          ))}
        </div>
      </div>

      <div className="add-section">
        <p>Product name</p>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div className="add-section">
        <p>Product description</p>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      <div className="row">
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option>Men</option>
          <option>Women</option>
          <option>Kids</option>
        </select>

        <select
          value={subCategory}
          onChange={(e) => setSubCategory(e.target.value)}
        >
          <option>Topwear</option>
          <option>Bottomwear</option>
          <option>Winterwear</option>
        </select>

        {/* ✅ FIXED INPUT */}
        <input
          type="number"
          value={price}
          placeholder="25"
          onChange={(e) => setPrice(e.target.value)}
        />
      </div>

      <div className="sizes">
        {sizeOptions[subCategory].map((size) => (
          <span
            key={size}
            className={sizes.includes(size) ? "active" : ""}
            onClick={() => toggleSize(size)}
          >
            {size}
          </span>
        ))}
      </div>

      <div className="bestseller">
        <input
          type="checkbox"
          checked={bestseller}
          onChange={handleBestsellerChange}
        />
        <label>
          {bestseller ? "Added to bestseller" : "Add to bestseller"}
        </label>
      </div>

      <button type="submit" className="add-btn">
        ADD
      </button>
    </form>
  );
};

export default Add;
