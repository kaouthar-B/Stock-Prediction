import React, { useState } from "react";
import axios from "axios";
import PredictionButtons from "./Form/PredictionButtons";
import NewChart from "./ShowChart/newchart";
import News from "../News/news";
import StockOverview from "../News/StockOverview";
import Performance from "./Performance/performance";

const Trading = () => {
  const [historicData, setHistoricData] = useState([]);
  const [historicDates, setHistoricDates] = useState([]);
  const [futurePredictions, setFuturePredictions] = useState([]);
  const [futureDates, setFutureDates] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchHistoricData = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await axios.get("http://127.0.0.1:5000/data", {
        params: {
          start: "2024-12-01",
          end: "2025-01-25",
        },
      });

      const { data } = response.data;
      if (data) {
        const dates = data.map((entry) => entry.Date);
        const prices = data.map((entry) => entry.Close);

        setHistoricDates(dates);
        setHistoricData(prices);
      } else {
        setError("Aucune donnée historique disponible.");
      }
    } catch (err) {
      setError("Erreur lors de la récupération des données historiques.");
    } finally {
      setLoading(false);
    }
  };

  const fetchFuturePredictions = async (modelKey) => {
    try {
      setLoading(true);
      setError("");
      const response = await axios.post(
        `http://127.0.0.1:5000/predictions/${modelKey}`,
        { ticker: "KO", days: parseInt(modelKey) }
      );

      const { predictions, dates } = response.data;
      if (predictions && dates) {
        setFuturePredictions(predictions);
        setFutureDates(dates);
      } else {
        setError("Aucune prédiction disponible.");
      }
    } catch (err) {
      setError("Erreur lors de la récupération des prédictions futures.");
    } finally {
      setLoading(false);
    }
  };

  const loadData = async (modelKey) => {
    await fetchHistoricData();
    await fetchFuturePredictions(modelKey);
  };

  return (
    <div className="trading-container">
      <div className="section1">
        <div className="left-buttons">
          <PredictionButtons onLoadData={loadData} loading={loading} />
          {error && <p className="error-message">{error}</p>}
        </div>
        <div className="right-chart">
          <NewChart
            historicDates={historicDates}
            historicData={historicData}
            futureDates={futureDates}
            futurePredictions={futurePredictions}
          />
        </div>
      </div>
      <div className="section2">
        <Performance ticker="KO" startDate="2024-12-01" endDate="2025-01-03" />
        <StockOverview ticker="KO" />
        <News />
      </div>
    </div>
  );
};

export default Trading;
