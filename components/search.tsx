"use client";
import { usePathname, useSearchParams, useRouter } from "next/navigation";
import { IoSearch } from "react-icons/io5";


const Search = () => {

  const searchParams = useSearchParams();
  const pathName = usePathname();
  const {replace} = useRouter();


  const handleSearch = (term: string)=>{
    const params = new URLSearchParams(searchParams);
    if(term) {
      params.set('query', term)
    } else {
      params.delete('query')
    }
    replace(`${pathName}?${params.toString()}`)
  } 
    return (
        <div className="relative flex flex-1">
            <input
                onChange={(e) => handleSearch(e.target.value)}
                type="text"
                placeholder="Search Transaction..."
                className="w-full border-gray-200 py-2 pl-10  text-sm outline-2"
                defaultValue={searchParams.get('query')?.toString()}
            />
            <IoSearch className="absolute left-3 top-2 w-5 h-5 text-gray-500" />
        </div>
    );
};

export default Search;
