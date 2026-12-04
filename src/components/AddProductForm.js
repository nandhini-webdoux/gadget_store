"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { createProduct } from "@/app/products/new/actions";

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

export default function AddProductForm() {
  const [formData, setFormData] = useState({
    name: "",
    brand: "",
    category: "",
    price: "",
    stock: "",
    description: "",
  });

  const [selectedImage, setSelectedImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [isPending, startTransition] = useTransition();
  const fileInputRef = useRef(null);
  const messageTimeoutRef = useRef(null); // <-- Added timer ref

  // Clean up object URL to avoid memory leaks
  useEffect(() => {
    if (!selectedImage) {
      setPreviewUrl("");
      return;
    }

    const objectUrl = URL.createObjectURL(selectedImage);
    setPreviewUrl(objectUrl);

    return () => URL.revokeObjectURL(objectUrl);
  }, [selectedImage]);

  // Clean up success message timer on unmount
  useEffect(() => {
    return () => {
      if (messageTimeoutRef.current) {
        clearTimeout(messageTimeoutRef.current);
      }
    };
  }, []);

  function showTemporarySuccess(text, delayMs = 2000) {
    setMessage(text);

    if (messageTimeoutRef.current) {
      clearTimeout(messageTimeoutRef.current);
    }

    messageTimeoutRef.current = setTimeout(() => {
      setMessage("");
    }, delayMs);
  }

  function handleFileSelection(file) {
    setError("");

    if (!file) {
      setSelectedImage(null);
      return;
    }

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file.");
      return;
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      setError("Image size must be smaller than 5 MB.");
      return;
    }

    setSelectedImage(file);
  }

  function handleClearImage() {
    setSelectedImage(null);
    setError("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    setMessage("");
    setError("");

    if (!selectedImage) {
      setError("Please select a product image.");
      return;
    }

    startTransition(async () => {
      try {
        // Step 1: Upload image to Cloudinary
        const uploadData = new FormData();
        uploadData.append("image", selectedImage);

        const uploadResponse = await fetch("/api/upload", {
          method: "POST",
          body: uploadData,
        });

        const uploadResult = await uploadResponse.json();

        if (!uploadResponse.ok) {
          throw new Error(uploadResult.message);
        }

        // Step 2: Save product details in PostgreSQL
        const result = await createProduct({
          ...formData,
          image: uploadResult.imageUrl,
        });

        if (!result.success) {
          throw new Error(result.message);
        }

        // Shows for 2 seconds, then clears automatically
        showTemporarySuccess("Product added successfully!", 2000);

        // Reset form
        setFormData({
          name: "",
          brand: "",
          category: "",
          price: "",
          stock: "",
          description: "",
        });

        handleClearImage();
      } catch (err) {
        setError(err.message || "Something went wrong.");
      }
    });
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto max-w-2xl space-y-5 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm"
    >
      {message && (
        <p className="rounded-lg bg-green-100 p-3 text-green-700">
          {message}
        </p>
      )}

      {error && (
        <p className="rounded-lg bg-red-100 p-3 text-red-700">
          {error}
        </p>
      )}

      <div>
        <label className="mb-2 block font-semibold">
          Product Name
        </label>
        <input
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          placeholder="Enter product name"
          className="w-full rounded-lg border border-slate-300 p-3"
        />
      </div>

      <div>
        <label className="mb-2 block font-semibold">Brand</label>
        <input
          name="brand"
          value={formData.brand}
          onChange={handleChange}
          required
          placeholder="Enter brand"
          className="w-full rounded-lg border border-slate-300 p-3"
        />
      </div>

      <div>
        <label className="mb-2 block font-semibold">Category</label>
        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          required
          className="w-full rounded-lg border border-slate-300 p-3"
        >
          <option value="">Select category</option>
          <option value="Phones">Phones</option>
          <option value="Laptops">Laptops</option>
          <option value="Audio">Audio</option>
          <option value="Wearables">Wearables</option>
          <option value="Accessories">Accessories</option>
        </select>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-2 block font-semibold">
            Price (₹)
          </label>
          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            min="0.01"
            step="0.01"
            required
            placeholder="Enter price"
            className="w-full rounded-lg border border-slate-300 p-3"
          />
        </div>

        <div>
          <label className="mb-2 block font-semibold">Stock</label>
          <input
            type="number"
            name="stock"
            value={formData.stock}
            onChange={handleChange}
            min="0"
            step="1"
            required
            placeholder="Available quantity"
            className="w-full rounded-lg border border-slate-300 p-3"
          />
        </div>
      </div>

      <div>
        <label className="mb-2 block font-semibold">
          Description
        </label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          required
          rows={4}
          placeholder="Describe the product"
          className="w-full rounded-lg border border-slate-300 p-3"
        />
      </div>

      {/* Custom Product Image Dropzone */}
      <div>
        <label className="mb-2 block font-semibold">
          Product Image
        </label>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={(event) =>
            handleFileSelection(event.target.files?.[0] || null)
          }
          className="sr-only"
        />

        {!selectedImage ? (
          <div
            role="button"
            tabIndex={0}
            onClick={() => fileInputRef.current?.click()}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                fileInputRef.current?.click();
              }
            }}
            onDragOver={(event) => {
              event.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(event) => {
              event.preventDefault();
              setIsDragging(false);
              handleFileSelection(event.dataTransfer.files?.[0] || null);
            }}
            className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed p-6 text-center transition ${
              isDragging
                ? "border-blue-600 bg-blue-50/70"
                : "border-slate-300 bg-slate-50/60 hover:border-blue-500 hover:bg-blue-50/40"
            }`}
          >
            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-blue-100 text-blue-600">
              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
                />
              </svg>
            </div>

            <p className="text-sm font-medium text-slate-700">
              <span className="font-semibold text-blue-600">
                Click to upload
              </span>{" "}
              or drag and drop
            </p>
            <p className="mt-1 text-xs text-slate-500">
              PNG, JPG, WEBP up to 5 MB
            </p>
          </div>
        ) : (
          <div className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 p-3">
            <div className="flex min-w-0 items-center gap-3">
              {previewUrl && (
                <img
                  src={previewUrl}
                  alt={selectedImage.name}
                  className="h-16 w-16 shrink-0 rounded-lg border border-slate-200 object-cover"
                />
              )}
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-slate-800">
                  {selectedImage.name}
                </p>
                <p className="text-xs text-slate-500">
                  {(selectedImage.size / (1024 * 1024)).toFixed(2)} MB
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-100"
              >
                Change
              </button>
              <button
                type="button"
                onClick={handleClearImage}
                className="rounded-lg bg-red-50 px-3 py-1.5 text-xs font-medium text-red-600 transition hover:bg-red-100"
              >
                Remove
              </button>
            </div>
          </div>
        )}
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="w-full rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isPending ? "Uploading and Adding..." : "Add Product"}
      </button>
    </form>
  );
}