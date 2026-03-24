import React, { useState } from "react";
import Navbar from "../components/Navbar";
import UrlInputForm from "../components/UrlInputForm";
import Footer from "../components/Footer";
import { summariseVideo } from "../api/summariseApi";

const Home = () => {
  const [loading, setLoading] = useState(false);

  const handleSummarise = async (videoUrl) => {
    try {
      setLoading(true);

      const result = await summariseVideo(videoUrl);

      localStorage.setItem("lastSummary", JSON.stringify(result));

      window.location.href = "/result";
    } catch (error) {
      alert(error.message || "Error generating summary.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <Navbar />

      <main style={styles.main}>
        <div style={styles.container}>
          <h1 style={styles.heading}>AI-Powered Video Summaries</h1>
          <p style={styles.subtext}>
            Turn long YouTube videos into concise summaries in seconds.
          </p>

          <UrlInputForm 
            onSubmit={handleSummarise} 
            loading={loading}
          />

          {loading && (
            <div style={styles.loaderWrapper}>
              <div style={styles.spinner}></div>
              <p style={styles.loadingText}>
                Generating summary... Please wait
              </p>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
  },
  main: {
    flex: 1,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "40px 20px",
  },
  container: {
    width: "95%",
    maxWidth: "950px",
    textAlign: "center",
    background: "rgba(255,255,255,0.08)",
    padding: "70px 60px",
    borderRadius: "22px",
    boxShadow: "0 25px 50px rgba(0,0,0,0.35)",
    backdropFilter: "blur(12px)",
  },
  heading: {
    fontSize: "42px",
    marginBottom: "15px",
  },
  subtext: {
    fontSize: "18px",
    marginBottom: "30px",
    opacity: 0.9,
  },
  loaderWrapper: {
    marginTop: "30px",
  },
  spinner: {
    width: "45px",
    height: "45px",
    border: "5px solid rgba(255,255,255,0.2)",
    borderTop: "5px solid #00e5ff",
    borderRadius: "50%",
    animation: "spin 1s linear infinite",
    margin: "0 auto",
  },
  loadingText: {
    marginTop: "15px",
    fontSize: "16px",
    opacity: 0.8,
  }
};

export default Home;