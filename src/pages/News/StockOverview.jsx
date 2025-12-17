import React, { useEffect, useState } from "react";

const StockOverview = ({ ticker }) => {
  const [stockData, setStockData] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStockData = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          `https://financialmodelingprep.com/api/v3/quote/${ticker}?apikey=ABN4NTLCmPYLhSLnD37G3rRztQMFk9Jz`
        );
        const data = await response.json();
        if (data && data.length > 0) {
          setStockData(data[0]);
        } else {
          setError("No data available for the ticker.");
        }
      } catch (err) {
        setError("Error fetching stock data.");
      } finally {
        setLoading(false);
      }
    };

    fetchStockData();
  }, [ticker]);

  if (loading) return <div>Loading stock data...</div>;
  if (error) return <div>{error}</div>;

  const isPositive = stockData.changesPercentage > 0;

  return (
    <div className="stock-overview-card">
      <div className="stock-header">
        <h3 className="stock-name">{stockData.name || "N/A"}</h3>
        <p className="stock-ticker">Ticker: {stockData.symbol}</p>
      </div>
      <div className="stock-details">
        <p className="stock-price">
          <span>Current Price:</span> ${stockData.price?.toFixed(2) || "N/A"}
        </p>
        <p className={`stock-change ${isPositive ? "positive" : "negative"}`}>
          <span>Change:</span> {isPositive ? "+" : ""}
          {stockData.changesPercentage?.toFixed(2) || "N/A"}%
        </p>
        <p className="stock-volume">
          <span>Volume:</span> {stockData.volume || "N/A"}
        </p>
      </div>
    </div>
  );
};

export default StockOverview;
