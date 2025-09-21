"use client";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import React, { useEffect, useState } from "react";

const ProductGrid = () => {
    const [products, setProducts] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const searchParams = useSearchParams();

    useEffect(() => {
        const fetchProducts = async () => {
            const query = searchParams.get("q");

            if (!query) {
                setProducts([]);
                return;
            }

            try {
                setLoading(true);
                setError(null);

                const response = await fetch("/api/search", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ query }),
                });

                if (!response.ok) {
                    throw new Error("Failed to fetch products");
                }

                const data = await response.json();
                setProducts(data);
            } catch (err: any) {
                console.error(err);
                setError("Something went wrong while fetching products.");
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, [searchParams]);

    if (loading) {
        return <div className="text-center text-gray-500">...Loading</div>;
    }

    if (error) {
        return <p className="text-red-500 text-center">{error}</p>;
    }

    if (!products.length) {
        return (
            <p className="text-gray-500 text-center">
                No Products Found, try a different search term.
            </p>
        );
    }

    return (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
            {products.map((product: any) => (
                <div
                    key={product.id || product.sku}
                    className=" rounded-md p-4 border border-gray-200"
                >
                    <Image alt="no image" src={product.image} width={100} height={100} />
                    <h2 className="text-lg font-semibold">{product.name || product.title}</h2>

                    <p className="text-sm text-gray-500">{product.brand}</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                        {product.colors?.map((color: string) => (
                            <span
                                key={color}
                                className="px-2 py-1 bg-gray-500 text-white text-xs rounded-full"
                            >
                                {color}
                            </span>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
};

export default ProductGrid;
