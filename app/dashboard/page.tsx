// export default function DashboardPage() {
//   return (
//     <div className="min-h-screen p-10 bg-gray-100">
//       <h1 className="text-4xl font-bold mb-6">
//         Dashboard
//       </h1>

//       <div className="grid grid-cols-3 gap-6">
//         <div className="bg-white p-6 rounded-2xl shadow">
//           <h2 className="text-xl font-semibold">
//             Total Apps
//           </h2>
//           <p className="text-3xl mt-4">0</p>
//         </div>

//         <div className="bg-white p-6 rounded-2xl shadow">
//           <h2 className="text-xl font-semibold">
//             Total Records
//           </h2>
//           <p className="text-3xl mt-4">0</p>
//         </div>

//         <div className="bg-white p-6 rounded-2xl shadow">
//           <h2 className="text-xl font-semibold">
//             Active Schemas
//           </h2>
//           <p className="text-3xl mt-4">0</p>
//         </div>
//       </div>
//     </div>
//   );
// }

"use client";

import { useEffect, useState } from "react";

export default function DashboardPage() {
  const [apps, setApps] = useState<any[]>([]);

  useEffect(() => {
    fetch("/api/applications")
      .then((res) => res.json())
      .then((data) => setApps(data));
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-4xl font-bold mb-8">
        Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {apps.map((app) => (
          <div
            key={app.id}
            className="bg-white p-6 rounded-2xl shadow"
          >
            <h2 className="text-2xl font-semibold">
              {app.appName}
            </h2>

            <p className="text-gray-500 mt-2">
              Dynamic schema application
            </p>

            <p className="text-sm text-gray-400 mt-4">
              {new Date(app.createdAt).toLocaleDateString()}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}