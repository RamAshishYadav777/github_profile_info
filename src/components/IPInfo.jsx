import React, { useEffect, useState } from "react";
import axios from "axios";

const IPInfo = () => {
  const [info, setInfo] = useState({});

  useEffect(() => {
    const fetchIPInfo = async () => {
      try {
        const res = await axios.get("https://ipapi.co/json/");
        setInfo(res.data);
      } catch (error) {
        console.error("Failed to fetch IP info:", error);
      }
    };

    fetchIPInfo();
  }, []);

  return (
    <div className="card p-3 mt-3">
      <h5>📍 Your Location Info</h5>
      <p>
        <strong>IP:</strong> {info.ip}
      </p>
      <p>
        <strong>City:</strong> {info.city}
      </p>
      <p>
        <strong>Country:</strong> {info.country_name}
      </p>
    </div>
  );
};

export default IPInfo;
