import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const data = {
  labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
  datasets: [
    {
      label: "Revenue",
      data: [500, 800, 750, 900, 1200, 1500],
      backgroundColor: "#57007B",
    },
  ],
};

export default function RevenueChart() {
  return (
    <div className="bg-[#2c2f33] p-4 rounded-lg shadow hover:shadow-lg transition">
      <h2 className="text-white font-bold mb-2">Revenue</h2>
      <Bar data={data} />
    </div>
  );
}
