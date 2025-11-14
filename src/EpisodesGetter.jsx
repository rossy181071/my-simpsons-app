import { useEffect, useState } from "react";

function EpisodesGetter({ page: initialPage, callback}) {

    const [ page, setPage] = useState(initialPage)

    useEffect(() => {
        fetch(`https://thesimpsonsapi.com/api/episodes`)
        .then(response => response.json())
        .then(body => {
            callback(body.results)
        })
        .catch(e => console.log(e))
    }, [])

}
export default EpisodesGetter