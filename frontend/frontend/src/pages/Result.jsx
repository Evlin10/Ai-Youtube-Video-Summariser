import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Result = () => {
  const stored = JSON.parse(localStorage.getItem("lastSummary"));

  const summaryText = stored?.summary || "No summary available.";

  return (
    <>
      <Navbar />

      <div style={styles.container}>
        <div style={styles.card}>
          <h2>Summary</h2>
          <p>{summaryText}</p>
        </div>
      </div>

      <Footer />
    </>
  );
};

const styles = {
  container: {
    minHeight: "calc(100vh - 140px)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    maxWidth: "700px",
    background: "rgba(255,255,255,0.08)",
    padding: "40px",
    borderRadius: "16px",
  }
};

export default Result;