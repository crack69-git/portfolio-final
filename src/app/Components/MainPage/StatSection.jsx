export default function StatsCard() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-white shadow rounded-lg p-6 mt-5">
      {/* Total Likes */}
      <div className="flex items-center space-x-4">
        <div>
          <p className="text-sm font-medium text-gray-500">Total Likes</p>
          <p className="text-2xl font-bold text-gray-900">25.6K</p>
          <p className="text-xs text-green-600">21% more than last month</p>
        </div>
      </div>

      {/* Page Views */}
      <div className="flex items-center space-x-4">
        <div>
          <p className="text-sm font-medium text-gray-500">Page Views</p>
          <p className="text-2xl font-bold text-gray-900">2.6M</p>
          <p className="text-xs text-green-600">21% more than last month</p>
        </div>
      </div>

      {/* Tasks Done */}
      <div className="flex items-center space-x-4">
        <div>
          <p className="text-sm font-medium text-gray-500">Tasks Done</p>
          <p className="text-2xl font-bold text-gray-900">86%</p>
          <p className="text-xs text-red-600">31 tasks remaining</p>
        </div>
      </div>
    </div>
  );
}
