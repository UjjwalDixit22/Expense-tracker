import React from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

// Register Chart.js components once for the entire app.
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

/**
 * ChartComponent renders a bar chart of total spending per category.
 * @param {{ expenses: Array }} props
 */
const ChartComponent = ({ expenses }) => {
  const totalsByCategory = expenses.reduce((accumulator, expense) => {
    const key = expense.category;
    if (!accumulator[key]) {
      accumulator[key] = 0;
    }
    accumulator[key] += expense.amount;
    return accumulator;
  }, {});

  const labels = Object.keys(totalsByCategory);
  const dataValues = labels.map((label) => totalsByCategory[label]);

  if (labels.length === 0) {
    return <div>No data available for chart.</div>;
  }

  const data = {
    labels,
    datasets: [
      {
        label: 'Amount Spent',
        data: dataValues,
        backgroundColor: 'rgba(54, 162, 235, 0.6)',
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Expenses by Category',
      },
    },
  };

  return <Bar data={data} options={options} />;
};

export default ChartComponent;
