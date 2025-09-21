"use client"

import { Search } from "lucide-react";
import { useRouter } from "next/navigation";

const SearchFilter = () => {
    const router = useRouter();

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        const fromData = new FormData(e.currentTarget as HTMLFormElement);
        const query = fromData.get("q")?.toString().trim();
        if (query) router.push(`/?q=${encodeURIComponent(query)}`)
    }

    return <form onSubmit={handleSearch} className="w-full flex items-center justify-center">
        <div className=" gap-3 border-2 px-2 py-2 rounded-md border-gray-600 flex relative items-center mb-5">
            <Search className=" text-gray-600" />
            <input name="q" type="text" placeholder="search  for product (e.g 'comfortable running shoes for flat)" className=" text-[18px]  text-gray-600 font-semibold w-[550px]  border-0 outline-0"
            />
        </div>
    </form>
};

export default SearchFilter;
