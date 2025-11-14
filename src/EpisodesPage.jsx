import Episodes from  "./Episodes.jsx"
import EpisodesGetter from "./EpisodesGetter.jsx"
import { useState } from "react"

function EpisodesPage() {

    const [episodes, setEpisodes] = useState([])

    return (
        <>
        {episodes.map(c => <Episodes {...c} />)}
        <EpisodesGetter callback={setEpisodes} />
        </>
    );
}

export default EpisodesPage