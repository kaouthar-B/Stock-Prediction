import axios from 'axios';

export const fetchHistoricalData = async (ticker, start, end) => {
  const response = await axios.get(`http://127.0.0.1:5000/data?ticker=${ticker}&start=${start}&end=${end}`);
  return response.data;
};

export const fetchPredictionData = async (ticker, start, end) => {
  const response = await axios.post(`http://127.0.0.1:5000/predict/gru`, { ticker, start, end });
  return response.data;
};
