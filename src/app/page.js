import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { getFeaturedProducts } from "@/lib/products";

export default function Home() {
  const featuredProducts = getFeaturedProducts();

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">

      {/* Hero Section */}
      <section className="rounded-2xl bg-slate-900 px-8 py-16 text-white">
        <p className="text-sm uppercase tracking-widest text-blue-300">
          Welcome to Gadget Store
        </p>

        <h1 className="mt-3 text-4xl font-bold md:text-5xl">
          Discover Your Next Gadget
        </h1>

        <p className="mt-4 max-w-xl text-slate-300">
          Explore phones, laptops, audio, wearables and accessories.
        </p>

        <Link
          href="/products"
          className="mt-7 inline-block rounded-lg bg-white px-6 py-3 font-semibold text-slate-900 hover:bg-slate-200"
        >
          Explore Products
        </Link>
      </section>

      {/* Featured Products */}
      <section className="mt-14">
        <h2 className="text-3xl font-bold">Featured Products</h2>

        <p className="mt-2 text-gray-600">
          Explore our selected gadgets.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

    </div>
  );
}