import Location from "./Location.jsx"
import LocationGetter from "./LocationGetter.jsx"
import { useState } from "react"

function LocationsPage() {

  const [locations, setLocations] = useState([])

  return (
    <>
      {locations.map(c => <Location {...c} />)}
      <LocationGetter callback={setLocations} />

    </>
  );
}

export default LocationsPage