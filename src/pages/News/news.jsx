import React, { useEffect, useState } from "react";
import axios from "axios";

function News() {
  const [newsData, setNewsData] = useState([]);
  const [currentArticleIndex, setCurrentArticleIndex] = useState(0);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const apiKey = "02cd05e190fd4882b0a58fda9e282722"; // Votre clé API

    const fetchNews = async () => {
      try {
        const response = await axios.get(
          `https://newsapi.org/v2/everything?q=Maroc&apiKey=${apiKey}`
        );

        console.log("Données de l'API :", response.data);

        if (response.data.articles && response.data.articles.length > 0) {
          const newsWithFormattedDate = response.data.articles.map((article, index) => ({
            id: index,
            url: article.url,
            image: article.urlToImage || "default-image.jpg", // Image par défaut si aucune n'est fournie
            headline: article.title || "Pas de titre disponible",
            summary: article.description || "Pas de résumé disponible.",
            formattedDate: new Date(article.publishedAt).toLocaleDateString(
              "fr-FR",
              {
                day: "numeric",
                month: "short",
                year: "numeric",
              }
            ),
          }));
          setNewsData(newsWithFormattedDate);
        } else {
          setErrorMessage("Aucune actualité disponible.");
        }
      } catch (error) {
        setErrorMessage("Erreur lors de la récupération des actualités.");
        console.error("Erreur lors de la requête à l'API :", error);
      }
    };

    fetchNews();
  }, []);

  useEffect(() => {
    if (newsData.length > 0) {
      const interval = setInterval(() => {
        setCurrentArticleIndex((prevIndex) =>
          prevIndex === newsData.length - 1 ? 0 : prevIndex + 1
        );
      }, 5000);

      return () => clearInterval(interval);
    }
  }, [newsData]);

  if (errorMessage) {
    return <div className="error-message">{errorMessage}</div>;
  }

  if (newsData.length === 0) {
    return <div>Chargement des actualités...</div>;
  }

  return (
    <div className="news-carousel">
      {newsData.map((article, index) => (
        <div
          key={article.id}
          className={`news-item ${
            index === currentArticleIndex ? "active" : "hidden"
          }`}
        >
          <a href={article.url} target="_blank" rel="noopener noreferrer">
            <img src={article.image} alt="News" />
          </a>
          <div className="news-content">
            <h3 className="news-title">{article.headline}</h3>
            <p className="news-date">{article.formattedDate}</p>
            <p className="news-summary">{article.summary}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default News;
