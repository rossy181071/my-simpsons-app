import{ useEffect, useState } from "react" ;

function LocationGetter ({page: initialPage, callback}) {

    const [ page, setPage ] = useState(initialPage)

    useEffect(() => {
        fetch(`https://thesimpsonsapi.com/api/locations`)
        .then(response => response.json())
        .then(body => {
            callback(body.results)
        })
        .catch(e => console.log(e))

    }, [])
}

export default LocationGetter 