import React, { useState } from "react";

const UrlInputForm = ({ onSubmit, loading }) => {
  const [url, setUrl] = useState("");
  const [hover, setHover] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (loading) return; // Prevent multiple clicks

    if (!url.trim()) {
      alert("Please enter a YouTube URL.");
      return;
    }

    if (!url.includes("youtube.com") && !url.includes("youtu.be")) {
      alert("Please enter a valid YouTube URL.");
      return;
    }

    onSubmit(url);
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <input
        type="text"
        placeholder="Paste YouTube URL"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        style={{
          ...styles.input,
          ...(loading ? styles.inputDisabled : {})
        }}
        disabled={loading}
      />

      <button
        type="submit"
        disabled={loading}
        style={{
          ...styles.button,
          ...(hover && !loading ? styles.buttonHover : {}),
          ...(loading ? styles.buttonDisabled : {})
        }}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        {loading ? "Generating..." : "Generate Summary"}
      </button>
    </form>
  );
};

const styles = {
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "16px"
  },
  input: {
    width: "100%",
    padding: "14px",
    fontSize: "1rem",
    borderRadius: "8px",
    border: "none",
    outline: "none"
  },
  inputDisabled: {
    opacity: 0.6,
    cursor: "not-allowed"
  },
  button: {
    marginTop: "10px",
    padding: "16px",
    fontSize: "1rem",
    width: "80%",
    alignSelf: "center",
    borderRadius: "10px",
    background: "linear-gradient(90deg, #00f5a0, #00d9f5)",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.3s ease",
    border: "none",
  },
  buttonHover: {
    transform: "translateY(-2px)",
    boxShadow: "0 10px 25px rgba(0, 245, 160, 0.4)"
  },
  buttonDisabled: {
    opacity: 0.6,
    cursor: "not-allowed",
    boxShadow: "none",
    transform: "none"
  }
};

export default UrlInputForm;