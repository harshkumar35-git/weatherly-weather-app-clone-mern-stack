import { useState } from "react";
import "../styles/SearchBar.css";

function SearchBar({ onSearch, onLocationSearch }) {
  const [city, setCity] = useState("");

  const handleSearch = () => {
    const trimmedCity = city.trim();

    if (!trimmedCity) return;

    onSearch(trimmedCity);
    setCity("");
  };

  return (
    <div className="search-wrapper">

      <div className="search-box">

        <input
          type="text"
          placeholder="🔍 Search any city..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleSearch();
            }
          }}
        />

        <button
          className="search-btn"
          onClick={handleSearch}
        >
          Search
        </button>

      </div>

      <button
        className="location-btn"
        onClick={onLocationSearch}
      >
        📍 Use My Location
      </button>

    </div>
  );
}

export default SearchBar;