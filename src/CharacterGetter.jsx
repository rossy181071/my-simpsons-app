import { useEffect, useState } from "react";

function CharacterGetter({ page: initialPage, callback}) {

    const [page, setPage] = useState(initialPage)

    useEffect(() => {
        fetch(`https://thesimpsonsapi.com/api/characters`)
        .then(response => response.json())
        .then(body => {
            callback(body.results)
        })
        .catch(e => console.log(e))
    }, [])

    return <></>
}

export default CharacterGetter 