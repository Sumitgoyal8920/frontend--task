import axios from "axios";
import { useEffect, useState } from "react";
import "./News.css";

export default function News() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios
      .get("https://gnews.io/api/v4/top-headlines?topic=technology&lang=en&token=YOUR_API_KEY")
      .then((res) => {
        setArticles(res.data.articles);
        setLoading(false);
      })
      .catch((err) => {
        setError("Failed to load news");
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="loader">Loading news...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <section className="page">
      <h2>Latest News</h2>
      <div className="news-container">
        {articles.map((article, index) => (
          <div key={index} className="news-card">
            <h3>{article.title}</h3>
            <p>{article.description}</p>
            <a href={article.url} target="_blank" rel="noreferrer">
              Read More →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}