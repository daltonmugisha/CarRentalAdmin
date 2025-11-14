import OverviewCards from "./OverviewCards";
import GrowthChart from "./Charts/GrowthChart";
import RevenueChart from "./Charts/RevenueChart";
import TopCarsChart from "./Charts/TopCarsChart";
import RecentPaymentsTable from "./Tables/RecentPaymentsTable";
import RecentTripsTable from "./Tables/RecentTripsTable";
import MapView from "./MapView";

export default function Dashboard() {
  return (
    <div className="p-6 text-white">
      <OverviewCards />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
        <GrowthChart />
        <RevenueChart />
      </div>
      <TopCarsChart />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
        <RecentPaymentsTable />
        <RecentTripsTable />
      </div>
      <MapView />
    </div>
  );
}
