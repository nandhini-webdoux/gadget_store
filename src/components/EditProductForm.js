
"use client";

import { useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { updateProduct } from "@/app/admin/products/[id]/edit/actions";

const categories = [
  "Phones",
  "Laptops",
  "Audio",
  "Wearables",
  "Accessories",
];

export default function EditProductForm({ product }) {
  const router = useRouter();
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({
    name: product.name,
    brand: product.brand,
    category: product.category,
    price: String(product.price),
    stock: String(product.stock),
    description: product.description,
  });

  const [selectedImage, setSelectedImage] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [isPending, startTransition] = useTransition();

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    setMessage("");
    setError("");

    startTransition(async () => {
      try {
        // Keep the existing image unless a new one is selected.
        let imageUrl = product.imageUrl;

        // Upload a new image only when selected.
        if (selectedImage) {
          const uploadData = new FormData();
          uploadData.append("image", selectedImage);

          const uploadResponse = await fetch("/api/upload", {
            method: "POST",
            body: uploadData,
          });

          const uploadResult = await uploadResponse.json();

          if (!uploadResponse.ok) {
            throw new Error(
              uploadResult.message || "Image upload failed."
            );
          }

          imageUrl = uploadResult.imageUrl;
        }

        const result = await updateProduct(product.id, {
          ...formData,
          image: imageUrl,
        });

        if (!result.success) {
          throw new Error(result.message);
        }

        setMessage("Product updated successfully!");

        router.refresh();
        router.push("/admin/products");
      } catch (error) {
        setError(error.message || "Something went wrong.");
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
          minLength={3}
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
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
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
          className="w-full rounded-lg border border-slate-300 p-3"
        />
      </div>

      <div>
        <label className="mb-2 block font-semibold">
          Current Product Image
        </label>

        <img
          src={product.imageUrl}
          alt={product.name}
          className="mb-4 h-36 w-36 rounded-xl border border-slate-200 bg-slate-50 object-contain p-2"
        />

        <label className="mb-2 block font-semibold">
          Upload New Image (Optional)
        </label>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={(event) =>
            setSelectedImage(event.target.files?.[0] || null)
          }
          className="w-full rounded-lg border border-slate-300 p-3"
        />

        {selectedImage && (
          <p className="mt-2 text-sm text-slate-600">
            New image: {selectedImage.name}
          </p>
        )}

        <p className="mt-1 text-sm text-slate-500">
          Leave this empty to keep the current image.
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={isPending}
          className="flex-1 rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isPending ? "Updating Product..." : "Save Changes"}
        </button>

        <button
          type="button"
          onClick={() => router.push("/admin/products")}
          disabled={isPending}
          className="rounded-lg border border-slate-300 px-5 py-3 font-semibold text-slate-700 hover:bg-slate-50"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
