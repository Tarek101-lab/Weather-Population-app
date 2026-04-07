
function Search({ onSearchInput, onSearch }: { onSearchInput: (event: React.ChangeEvent<HTMLInputElement>) => void; onSearch: () => void }) {
  return (
    <div className="search">
        <div className="search-label">Search</div>
        <input type="text" placeholder="Enter city name..." onChange={onSearchInput} />
        <button onClick={onSearch}>Search</button>
    </div>
  )
}

export default Search