import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const History = () => {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    const token = localStorage.getItem("token");

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/api/history",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();
      setHistory(data);
    } catch (error) {
      console.error("Error fetching history:", error);
    }
  };

  return (
    <>
      <Navbar />

      <div style={styles.container}>
        <h2>Your Summary History</h2>

        {history.length === 0 ? (
          <p>No summaries yet.</p>
        ) : (
          history.map((item) => (
            <div key={item.id} style={styles.card}>
              <p><strong>Video:</strong> {item.video_url}</p>
              <p>{item.summary_text}</p>
              <small>{item.created_at}</small>
            </div>
          ))
        )}
      </div>

      <Footer />
    </>
  );
};

const styles = {
  container: {
    maxWidth: "800px",
    margin: "40px auto",
    padding: "20px",
  },
  card: {
    background: "rgba(255,255,255,0.08)",
    padding: "20px",
    borderRadius: "12px",
    marginBottom: "20px",
  },
};

export default History;