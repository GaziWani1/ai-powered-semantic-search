import { Suspense } from "react";
import SearchFilter from "./components/SearchFilter";
import ProductGrid from "./components/ProductGrid";

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-8">
      <main className="flex flex-col">
        <h1 className="text-3xl text-gray-600 font-bold mb-6 text-center">
          Search Product
        </h1>
        <div className="md:col-span-1">
          <SearchFilter />
        </div>
        <Suspense fallback={
          <div>
            Loading...
          </div>
        }>
          <ProductGrid />
        </Suspense>
      </main>
    </div>

  );
}
