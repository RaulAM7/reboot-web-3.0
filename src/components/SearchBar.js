export default function SearchBar ({ searchValue }) {
  return (
    <div className="relative md:w-1/2 my-2 flex items-center">
      <img src="/search.svg" alt="search" className="absolute ml-3" />
      <input
        className="w-full px-2 text-lg border p-2 pl-10 rounded-[4px]"
        placeholder="Buscar..."
        onChange={searchValue}
      />
    </div>
  )
}
