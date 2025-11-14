import Character from "./Character.jsx"
import CharacterGetter from "./CharacterGetter.jsx"
import { useState } from "react"

function CharactersPage() {

  const [characters, setCharacters] = useState([])

  return(
    <>
    {characters.map(c => <Character {...c}/>)}
    <CharacterGetter callback={setCharacters} />
    </>
  );
}

export default CharactersPage