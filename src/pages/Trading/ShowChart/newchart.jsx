import React from 'react';
import { Line } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js';

// Enregistrer les composants nécessaires pour Chart.js
ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
);

const NewChart = ({ historicDates, historicData, futureDates, futurePredictions }) => {
    const chartData = {
        labels: [...historicDates, ...futureDates],
        datasets: [
            {
                label: 'Données Historiques',
                data: historicData,
                borderColor: '#4CAF50', // Green for historical data
                backgroundColor: 'rgba(76, 175, 80, 0.2)',
                tension: 0.4,
            },
            {
                label: 'Prédictions Futures',
                data: [
                    ...Array(historicData.length).fill(null),
                    ...futurePredictions,
                ],
                borderColor: '#FF5722', // Orange for predictions
                backgroundColor: 'rgba(255, 87, 34, 0.2)',
                tension: 0.4,
            },
        ],
    };

    const chartOptions = {
        responsive: true,
        plugins: {
            legend: {
                position: 'top',
                labels: {
                    color: '#333', // Dark text for clarity
                    font: {
                        size: 14,
                        weight: 'bold',
                    },
                },
            },
            title: {
                display: true,
                text: 'Prix Historique et Prédictions Futures',
                color: '#0077b6',
                font: {
                    size: 18,
                    weight: 'bold',
                },
            },
        },
        scales: {
            x: {
                ticks: {
                    color: '#555', // Grey for x-axis labels
                    font: {
                        size: 12,
                    },
                },
                grid: {
                    display: false, // No vertical gridlines
                },
            },
            y: {
                ticks: {
                    color: '#555', // Grey for y-axis labels
                    font: {
                        size: 12,
                    },
                },
                grid: {
                    color: 'rgba(200, 200, 200, 0.2)', // Subtle horizontal gridlines
                },
            },
        },
    };

    return (
        <div className="chart-container">
            <Line data={chartData} options={chartOptions} />
        </div>
    );
};

export default NewChart;
