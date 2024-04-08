export default function SearchBar ({ searchValue }) {
  return (
    <div className="w-1/2 my-2 flex align-middle">
      <img src="/search.svg" alt="search" />
      <input
        className="w-full px-2 text-lg border"
        placeholder="Buscar..."
        onChange={searchValue}
      />
    </div>
  )
}
