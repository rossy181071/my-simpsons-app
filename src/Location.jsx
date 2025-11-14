import { useState } from "react";

function Location({name : initialName, image_path: imageUrl, town: initialTown, use: initialUse   }) {

    const BASE_URL = 'https://cdn.thesimpsonsapi.com/500'
    const [name, setName] = useState(initialName)
    const [image, setImage] = useState(`${BASE_URL}${imageUrl}`)
    const [town, setTown] = useState(initialTown)
    const [use, setUse] = useState(initialUse)
    console.log()

    return (
        <ul>
            <li>{name}</li>
            <li>{town}</li>
            <li>{use}</li>
            <img src={image} />
        </ul>
    );
}

export default Location