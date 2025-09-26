import React, { useEffect, useState } from "react";
import axios from "axios";

function Quote() {
  const [quote, setQuote] = useState("");
  const [author, setAuthor] = useState("");

  const fetchQuote = async () => {
    try {
      const res = await axios.get("https://zenquotes.io/api/today");
      if (res.data && res.data[0]) {
        setQuote(res.data[0].q);
        setAuthor(res.data[0].a);
      } else {
        setQuote("No quote found.");
        setAuthor("Unknown");
      }
    } catch (error) {
      console.error("Error fetching quote:", error);
      setQuote("Failed to load quote.");
      setAuthor("");
    }
  };

  useEffect(() => {
    fetchQuote();
  }, []);

  return (
    <div className="p-3 border rounded bg-light">
      <h4>Motivational Quote</h4>
      <blockquote className="blockquote">
        <p>{quote}</p>
        <footer className="blockquote-footer">{author}</footer>
      </blockquote>
    </div>
  );
}

export default Quote;
