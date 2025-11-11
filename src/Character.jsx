import { useState } from "react";

function Character({ name: initialName, age: initialAge, occupation: initialOccupation, portrait_path: portraitUrl}) {

    const BASE_URL = 'https://cdn.thesimpsonsapi.com/500'
    const [name, setName] = useState(initialName)
    const [age, setAge] = useState(initialAge)
    const [occupation, setOccupation] = useState(initialOccupation)
    const [portrait, setPortrait] = useState(`${BASE_URL}${portraitUrl}`)

    return (
        <ul>
            <li>{name}</li>
            <li>{age}</li>
            <li>{occupation}</li>
            <img src={portrait} />
        </ul>
    );
}

export default Character 