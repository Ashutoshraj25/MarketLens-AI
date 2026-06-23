import { useState } from "react";
import { analyzeCompany } from "../services/api";

function Home() {
  const [company, setCompany] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleAnalyze = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await analyzeCompany(company);

      console.log(data);
    } catch (err) {
      console.error(err);
      setError("An error occurred during analysis.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="home">
      <div className="container">
        <h1>AI Investment Research Agent</h1>

        <p>
          Analyze any company using AI and get an investment recommendation.
        </p>

        <div className="search-box">
          <input
            type="text"
            placeholder="Enter company name..."
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          />

          <button onClick={handleAnalyze}>
            {loading ? "Analyzing..." : "Analyze"}
          </button>
        </div>

        {error && <p style={{ color: "red" }}>{error}</p>}
      </div>
    </div>
  );
}

export default Home;