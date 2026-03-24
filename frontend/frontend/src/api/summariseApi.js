const API_BASE = "http://127.0.0.1:8000/api";

// =======================================
// Generate summary (Guest + Logged)
// =======================================

export async function summariseVideo(videoUrl) {
  const token = localStorage.getItem("token");

  const response = await fetch(
    `${API_BASE}/summarise?video_url=${encodeURIComponent(videoUrl)}`,
    {
      method: "POST",
      headers: token
        ? {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
          }
        : {
            "Content-Type": "application/json"
          }
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Failed to generate summary");
  }

  return data;
}


// =======================================
// Get user history (Login required)
// =======================================

export async function getHistory() {
  const token = localStorage.getItem("token");

  if (!token) {
    throw new Error("Login required");
  }

  const response = await fetch(`${API_BASE}/history`, {
    headers: {
      "Authorization": `Bearer ${token}`
    }
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Failed to fetch history");
  }

  return data;
}