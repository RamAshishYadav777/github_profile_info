import React, { useState } from "react";
import axios from "axios";

const GitHubUser = () => {
  const [inputValue, setInputValue] = useState(""); 
  const [userData, setUserData] = useState(null);
  const [error, setError] = useState("");

  const fetchUser = async (username) => {
    try {
      const response = await axios.get(
        `https://api.github.com/users/${username}`
      );
      setUserData(response.data);
      setError("");
    } catch (err) {
      console.error("Error fetching user:", err.message);
      setUserData(null);
      setError("User not found. Please try another username.");
    }
  };

  const handleSearch = () => {
    const trimmed = inputValue.trim();
    if (trimmed) {
      fetchUser(trimmed);
      setInputValue(""); 
    }
  };

  return (
    <div style={{ maxWidth: "500px", margin: "auto", textAlign: "center" }}>
      <h2>GitHub User Finder</h2>

      <input
        type="text"
        placeholder="Enter GitHub username"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        style={{ padding: "8px", width: "70%", marginBottom: "10px" }}
      />

      <br />

      <button onClick={handleSearch} style={{ padding: "8px 16px" }}>
        Search
      </button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {userData && (
        <div style={{ marginTop: "20px", textAlign: "left" }}>
          <img
            src={userData.avatar_url}
            alt="Avatar"
            style={{ width: "100px", borderRadius: "50%" }}
          />
          <h3>{userData.login}</h3>
          <p>{userData.bio || "No bio available."}</p>
          <p>Followers: {userData.followers}</p>
          <p>Following: {userData.following}</p>
          <p>Public Repos: {userData.public_repos}</p>
          <a href={userData.html_url} target="_blank" rel="noreferrer">
            View Profile
          </a>
        </div>
      )}
    </div>
  );
};

export default GitHubUser;
