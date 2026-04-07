
function Locationinfo( { searchInput, populationData }: { searchInput: string; populationData: any }) {
  return (
    <div className="location-container">
        <h2>{searchInput}</h2>
        <p>Saturday 4, 2026</p>
        <p>Population: {populationData?.toLocaleString()}</p>
    </div>
  )
}

export default Locationinfo