import React, { useState, useEffect } from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";

const Performance = () => {
  const [stock, setStock] = useState([]);
  const [error, setError] = useState(null);
  const [isTruncated, setIsTruncated] = useState(true);
  const ticker = "KO"; // Par défaut, ticker Coca-Cola
  const startDate = "2025-01-01";
  const endDate = "2025-01-26";

  useEffect(() => {
    fetchStockData(ticker, startDate, endDate);
  }, []);

  const fetchStockData = (ticker, startDate, endDate) => {
    fetch(`http://127.0.0.1:5000/data?ticker=${ticker}&start=${startDate}&end=${endDate}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        if (data.data && Array.isArray(data.data)) {
          setStock(data.data); // Utilise directement les données
        } else {
          console.error("Format inattendu des données :", data);
          setError("Unexpected data format.");
        }
      })
      .catch((error) => {
        console.error("Erreur lors de la récupération des données :", error);
        setError("Failed to fetch stock data.");
      });
  };

  const columns = [
    { label: "Date", key: "Date" },
    { label: "Open", key: "Open" },
    { label: "High", key: "High" },
    { label: "Low", key: "Low" },
    { label: "Close", key: "Close" },
    { label: "Volume", key: "Volume" },
  ];

  const displayedRows = isTruncated ? stock.slice(0, 6) : stock;

  return (
    <div className="performance-section">
      {error ? (
        <p className="text-red-500">{error}</p>
      ) : (
        <>
          <TableContainer component={Paper} className="performance-table">
            <Table>
              <TableHead>
                <TableRow>
                  {columns.map((column) => (
                    <TableCell key={column.key} align="center">
                      {column.label}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {displayedRows.map((row, index) => (
                  <TableRow key={index}>
                    {columns.map((column) => (
                      <TableCell key={column.key} align="center">
                        {column.key === "Date"
                          ? new Date(row[column.key]).toLocaleDateString()
                          : row[column.key] || "N/A"}
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          {stock.length > 6 && (
            <button
              onClick={() => setIsTruncated(!isTruncated)}
              className="toggle-truncate-btn"
            >
              {isTruncated ? "See More" : "See Less"}
            </button>
          )}
        </>
      )}
    </div>
  );
};

export default Performance;
