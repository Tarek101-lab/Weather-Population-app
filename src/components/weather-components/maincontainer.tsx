import Weatherinfo from "./weatherinfo"
import Locationinfo from "./locationinfo"
function maincontainer( { weatherData, searchInput, populationData }: { weatherData: any; searchInput: string; populationData: any }) {
    return (
    <div className="main-container">
        <Weatherinfo weatherData={weatherData} />
        <Locationinfo searchInput={searchInput} populationData={populationData?.population} />
    </div>
  )
}

export default maincontainer