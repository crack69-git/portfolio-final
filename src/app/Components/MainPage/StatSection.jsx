import { Separator } from "@heroui/react";
import { FaStar } from "react-icons/fa";

export default function StatsCard({ data, project }) {
  const len = project.length;
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-slate-800 border border-gray-600 shadow rounded-lg p-6 mt-5">
      <div className="flex items-center space-x-4">
        <div>
          <p className="text-sm font-medium text-white">Total Projects</p>
          <p className="text-2xl font-bold text-gray-300">{len}</p>
          {/* <p className="text-xs text-green-400">21% more than last month</p> */}
        </div>
      </div>

      <div className="flex items-center space-x-4">
        <div>
          <p className="text-sm font-medium text-white">Codeforces</p>
          <p className="text-2xl font-bold text-gray-300 flex items-center gap-1">
            {data[0]?.codeforcesRating}
            <FaStar size={20} className="text-yellow-500" />
          </p>
          {/* <p className="text-xs text-green-400">21% more than last month</p> */}
        </div>
      </div>

      <div className="flex items-center space-x-4">
        <div>
          <p className="text-sm font-medium text-white">Codechef</p>
          <p className="text-2xl font-bold text-gray-300 flex items-center gap-1">
            {data[0]?.codechefRating}
            <FaStar size={20} className="text-yellow-500" />
          </p>
        </div>
      </div>
    </div>
  );
}
