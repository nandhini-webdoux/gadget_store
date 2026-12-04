
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { getProductsStore } from "@/lib/productStore";
import ProductCard from "@/components/ProductCard";
import ProductCardActions from "@/components/ProductCardActions";

export const dynamicParams = true;
// Generate product pages at build time.
export function generateStaticParams() {
  const products = getProductsStore();

  return products.map((product) => ({
    id: String(product.id),
  }));
}

// Generate metadata for each product.
export async function generateMetadata({ params }) {
  const { id } = await params;
  const products = getProductsStore();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return {
      title: "Product Not Found",
    };
  }

  return {
    title: product.name,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
      images: [product.image],
    },
  };
}

export default async function ProductDetails({ params }) {
  const { id } = await params;
  const products = getProductsStore();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    notFound();
  }

  const relatedProducts = products.filter(
    (item) =>
      item.category === product.category &&
      item.id !== product.id
  );

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <Link
        href="/products"
        className="text-sm font-semibold text-blue-600 hover:underline"
      >
        ← Back to Products
      </Link>

      <div className="mt-8 grid grid-cols-1 gap-10 md:grid-cols-2">
        <div className="relative flex min-h-96 items-center justify-center rounded-2xl bg-slate-50 p-8">
          <Image
            src={product.image}
            alt={product.name}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-contain p-8"
          />
        </div>

        <div className="flex flex-col justify-center">
          <p className="font-medium text-blue-600">
            {product.category}
          </p>

          <h1 className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl">
            {product.name}
          </h1>

          <p className="mt-3 text-slate-500">
            Brand: {product.brand}
          </p>

          <p className="mt-5 text-3xl font-bold text-slate-900">
            ₹{product.price.toLocaleString("en-IN")}
          </p>

          <p className="mt-3 text-slate-600">
            ⭐ {product.rating || "Not rated"}
          </p>

          <div className="mt-4">
            <span
              className={`rounded-full px-4 py-2 text-sm font-semibold ${
                product.stock > 0
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {product.stock > 0
                ? `${product.stock} Available`
                : "Sold Out"}
            </span>
          </div>

          <div className="mt-8 border-t border-slate-200 pt-6">
            <h2 className="text-xl font-semibold">
              Product Description
            </h2>

            <p className="mt-3 leading-7 text-slate-600">
              {product.description}
            </p>
          </div>
          <div className="mt-8">
           <ProductCardActions
            productId={product.id}
            stock={product.stock}
            />
          </div>
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <section className="mt-16">
          <h2 className="text-2xl font-bold text-slate-900">
            Related Products
          </h2>

          <p className="mt-2 text-slate-500">
            Explore more products in {product.category}.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
