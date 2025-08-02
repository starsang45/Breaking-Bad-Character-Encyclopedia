import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [characters, setCharacters] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchCharacters = async () => {
      try {
        const res = await axios.get("http://localhost:8080/api/characters");
        setCharacters(res.data);
        setFiltered(res.data);
      } catch (err) {
        console.error("Failed to fetch characters:", err);
      }
    };
    fetchCharacters();
  }, []);

  const handleSearch = (e) => {
    const query = e.target.value.toLowerCase();
    setSearch(query);
    const filteredResults = characters.filter((char) =>
      char.name.toLowerCase().includes(query)
    );
    setFiltered(filteredResults);
  };

  return (
    <div className="container">
      <h1>Breaking Bad Character Encyclopedia</h1>
      <input
        type="text"
        placeholder="Search characters..."
        value={search}
        onChange={handleSearch}
        className="search-bar"
      />
      <div className="grid">
        {filtered.map((char) => (
          <div key={char.id} className="card">
            <img src={char.image} alt={char.name} />
            <h2>{char.name}</h2>
            <p>{char.occupation?.join(", ")}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
