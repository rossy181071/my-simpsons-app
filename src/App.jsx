import Header from "./Header.jsx"
import Footer from "./Footer.jsx"
import Character from "./Character.jsx"
import CharacterGetter from "./CharacterGetter.jsx"
import { useState } from "react"

function App() {

  const [characters, setCharacters] = useState([])

  return(
    <>
    <Header/>
    {characters.map(c => <Character {...c}/>)}
    <CharacterGetter callback={setCharacters} />
    <Footer/>
    </>

  );

}

export default App
