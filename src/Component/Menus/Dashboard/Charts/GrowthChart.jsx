import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const data = {
  labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
  datasets: [
    {
      label: "User Growth",
      data: [12, 19, 25, 30, 45, 60],
      borderColor: "#F76680",
      backgroundColor: "rgba(247,102,128,0.2)",
      tension: 0.4,
    },
  ],
};

export default function GrowthChart() {
  return (
    <div className="bg-[#2c2f33] p-4 rounded-lg shadow hover:shadow-lg transition">
      <h2 className="text-white font-bold mb-2">User Growth</h2>
      <Line data={data} />
    </div>
  );
}
