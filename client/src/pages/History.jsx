import { useEffect, useState } from "react";
import axios from "axios";

const History = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const userId = JSON.parse(localStorage.getItem("user"))?.email;

      const res = await axios.get(
        `http://localhost:5000/api/interview/${userId}`
      );

      setData(res.data);
    };

    fetchData();
  }, []);

  return (
    <div style={{ padding: 30 }}>
      <h1>📊 Interview History</h1>

      {data.map((item, i) => (
        <div key={i} style={{ border: "1px solid gray", margin: 10, padding: 10 }}>
          <p><b>Score:</b> {item.score}</p>
          <p><b>Weakness:</b> {item.weakness.join(", ")}</p>
          <p><b>Date:</b> {item.createdAt}</p>
        </div>
      ))}
    </div>
  );
};

export default History;