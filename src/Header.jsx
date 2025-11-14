function Header({callback}) {
    return(
        <header>
            <h1>My Simpson app</h1>
            <nav>
                <ul>
                  <li id="characters" onClick={callback}>Personajes</li>
                  <li id="locations" onClick={callback}>Lugares</li>
                  <li id="episodes" onClick= {callback}>Episodes</li>
                </ul>
            </nav>
            <hr></hr>
        </header>   
    );
}

export default Header   