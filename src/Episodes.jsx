import { useState } from "react";

function Episodes({ name: initialName, airdate: initialDate, image_path: portraitUrl, season: initialSeason, synopsis: initialSynopsis, episode_number: initialEpisode_number}

) {

    const BASE_URL = 'https://cdn.thesimpsonsapi.com/500'
    const [name, setName] = useState(initialName)
    const [airdate, setAirdate] = useState(initialDate)
    const [portrait, setPortrait] = useState(`${BASE_URL}${portraitUrl}`)
    const [season, setSeason] = useState(initialSeason)
    const [synopsis, setSynopsis] = useState(initialSynopsis)
    const [episode_number, setEpisode_number] = useState(initialEpisode_number)

    return (
        <ul>
            <li><h2>{name}</h2></li>
            <img src={portrait} />
            <li><h4>Season {season} Episode {episode_number}</h4></li>
            <li>{synopsis}</li>
            <li>{airdate}</li>
        </ul>
    );
}

export default Episodes