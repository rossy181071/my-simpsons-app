import { useState } from "react"
import Header from "./Header.jsx"
import Footer from "./Footer.jsx"
import CharactersPage from "./CharactersPage.jsx"
import LocationsPage from "./LocationsPage.jsx"
import EpisodesPage from "./EpisodesPage.jsx"

function App() {

  const [page, setPage] = useState('characters')

  const handleChangePage = event =>
    setPage(event.target.id)

  return(
    <>
    <Header callback={handleChangePage}/>
    <h1>{page}</h1>
    {page === 'characters' ? <CharactersPage /> : ''}
    {page === 'locations' ? <LocationsPage /> : ''}
    {page === 'episodes' ? <EpisodesPage /> : ''}

    <Footer/>
    </>

  );

}

export default App
