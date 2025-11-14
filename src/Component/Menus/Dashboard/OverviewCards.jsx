export default function OverviewCards() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      <div className="bg-[#2c2f33] p-4 rounded-lg shadow hover:shadow-lg transition">
        <h2 className="text-sm text-gray-400">Total Cars</h2>
        <p className="text-xl font-bold text-white">128</p>
      </div>
      <div className="bg-[#2c2f33] p-4 rounded-lg shadow hover:shadow-lg transition">
        <h2 className="text-sm text-gray-400">Total Drivers</h2>
        <p className="text-xl font-bold text-white">54</p>
      </div>
      <div className="bg-[#2c2f33] p-4 rounded-lg shadow hover:shadow-lg transition">
        <h2 className="text-sm text-gray-400">Bookings Today</h2>
        <p className="text-xl font-bold text-white">23</p>
      </div>
      <div className="bg-[#2c2f33] p-4 rounded-lg shadow hover:shadow-lg transition">
        <h2 className="text-sm text-gray-400">Pending Payments</h2>
        <p className="text-xl font-bold text-white">7</p>
      </div>
    </div>
  );
}
