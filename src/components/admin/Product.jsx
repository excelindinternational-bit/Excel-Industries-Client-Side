import React, { useEffect, useState } from "react";
import axios from "axios";
import { RiAddLargeFill, RiCloseLargeFill,RiUploadCloud2Line } from "@remixicon/react";
const ManageProduct = () => {
  return <div>Manage Product</div>;
};


const AddProduct = () => {
  const [subCategories, setSubCategories] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Form states matching your MongoDB schema
  const [name, setName] = useState("");
  const [modelNo, setModelNo] = useState("");
  const [subCategoryId, setSubCategoryId] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");

  // Description states
  const [description, setDescription] = useState([]);
  const [newLine, setNewLine] = useState("");

  async function getSubCategories() {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_SERVER_URI}/subcategory`
      );
      setSubCategories(response.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load subcategories");
    }
  }

  useEffect(() => {
    getSubCategories();
  }, []);

  // Add a single line to the description array
  function handleAddDescription() {
    const trimmed = newLine.trim();
    if (!trimmed) return;
    setDescription((prev) => [...prev, trimmed]);
    setNewLine("");
  }

  // Allow pressing Enter inside the description input without submitting the form
  function handleKeyDown(e) {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAddDescription();
    }
  }

  function handleImageChange(e) {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  }

  // Submit to backend using FormData (for Cloudinary/Multer image upload)
  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!name || !modelNo || !subCategoryId || !image) {
      setError("Please fill all fields and upload a product image.");
      return;
    }

    try {
      setLoading(true);
      const formData = new FormData();
      formData.append("name", name);
      formData.append("model_no", modelNo);
      formData.append("subCategory_Id", subCategoryId);
      formData.append("product_image", image);

      // Append each line separately so Multer/Express receives a real array
      description.forEach((line) => {
        formData.append("description[]", line);
      });

      await axios.post(`${import.meta.env.VITE_SERVER_URI}/product/add`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      // Reset form after success
      setName("");
      setModelNo("");
      setSubCategoryId("");
      setDescription([]);
      setImage(null);
      setPreview("");
      alert("Product added successfully!");
    } catch (err) {
      setError(err.response?.data?.message || "Error adding product");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="w-full h-full px-6 my-2">
      <header>
        <h1 className="text-3xl font-bold my-6">Add New Product</h1>
      </header>

      {error && (
        <p className="text-red-500 font-semibold text-base mb-4">{error}</p>
      )}

      {/* Top Grid */}
      <div className="grid mt-5 grid-cols-2 gap-6 w-full text-lg font-semibold">
        <div className="flex w-3/4 gap-2 flex-col">
          <label htmlFor="name">Product Name</label>
          <input
            name="name"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder=""
            className="border px-4 py-2 rounded shadow focus:outline-0 font-normal"
            type="text"
          />
        </div>

        <div className="flex w-1/2 gap-2 flex-col">
          <label htmlFor="model_no">Model Number</label>
          <input
            name="model_no"
            id="model_no"
            value={modelNo}
            onChange={(e) => setModelNo(e.target.value)}
            placeholder="e.g., EI - "
            className="border px-4 py-2 rounded shadow focus:outline-0 font-normal"
            type="text"
          />
        </div>

        <div className="flex w-3/4 gap-2 flex-col">
          <label htmlFor="subcategory">Select Subcategory</label>
          <select
            className="border font-normal px-4 py-2 rounded shadow focus:outline-0"
            name="subcategory"
            id="subcategory"
            value={subCategoryId}
            onChange={(e) => setSubCategoryId(e.target.value)}
          >
            <option value="" disabled>
              -- Select --
            </option>
            {subCategories.map((e) => (
              <option key={e._id} value={e._id}>
                {e.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Description & Image Upload Row */}
      <div className="flex gap-8 my-8 text-lg font-semibold w-full">
        {/* Left: Description */}
        <div className="w-1/2">
          <label className="block mb-2">Description (Line by Line)</label>

          {/* Existing Lines */}
          <div className="flex flex-col gap-3 font-normal mb-4">
            {description.map((line, index) => (
              <div
                key={index}
                className="flex justify-between items-center border rounded px-4 py-2 bg-gray-50"
              >
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-gray-600">
                    {index + 1}.
                  </span>
                  <span>{line}</span>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setDescription((prev) => prev.filter((_, i) => index !== i))
                  }
                  className="cursor-pointer"
                >
                  <RiCloseLargeFill color="red" size={18} />
                </button>
              </div>
            ))}
          </div>

          {/* Input Field + Add Button */}
          <div className="flex gap-2">
            <input
              type="text"
              value={newLine}
              onChange={(e) => setNewLine(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="e.g., Frame : Heavy Duty Steel"
              className="border px-4 py-2 rounded shadow focus:outline-0 font-normal flex-1"
            />
            <button
              type="button"
              onClick={handleAddDescription}
              className="cursor-pointer border-2 border-blue-800 font-semibold px-4 py-2 rounded flex items-center gap-2 text-blue-800 hover:bg-blue-50"
            >
              Add <RiAddLargeFill size={18} />
            </button>
          </div>
        </div>

        {/* Right: Image Upload */}
        <div className="w-1/2">
          <label className="block mb-2">Product Image</label>
          <label className="border-2 border-dashed border-gray-300 rounded-lg p-6 flex flex-col items-center justify-center cursor-pointer hover:border-blue-600 min-h-[200px]">
            {preview ? (
              <img
                src={preview}
                alt="Preview"
                className="max-h-44 object-contain rounded"
              />
            ) : (
              <div className="flex flex-col items-center text-gray-500 font-normal text-base">
                <RiUploadCloud2Line size={36} className="mb-2 text-blue-700" />
                <span>Click to upload product image</span>
              </div>
            )}
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
            />
          </label>
        </div>
      </div>

      {/* Submit Button */}
      <div className="flex justify-end mt-6">
        <button
          type="submit"
          disabled={loading}
          className="bg-slate-900 text-white px-6 py-2.5 rounded font-semibold hover:bg-slate-800 cursor-pointer disabled:opacity-50"
        >
          {loading ? "Saving..." : "Add Product"}
        </button>
      </div>
    </form>
  );
};



export { ManageProduct, AddProduct };
