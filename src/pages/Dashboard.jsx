
import StatCard from "../components/dashboard/StatCard";

import {
  Users,
  Contact,
  BriefcaseBusiness,
  IndianRupee,
} from "lucide-react";

const Dashboard = () => {
  return (
    <div className="space-y-8">

      {/* Dashboard Heading */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Dashboard Overview
        </h1>

        <p className="text-gray-500 mt-2">
          Track your CRM performance and business growth.
        </p>
      </div>

      {/* Analytics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">

        <StatCard
          title="Total Leads"
          value="1,240"
          icon={Users}
          color="bg-blue-100 text-blue-600"
          change="+12.5% this month"
        />

        <StatCard
          title="Total Contacts"
          value="850"
          icon={Contact}
          color="bg-purple-100 text-purple-600"
          change="+8.2% this month"
        />

        <StatCard
          title="Total Deals"
          value="320"
          icon={BriefcaseBusiness}
          color="bg-orange-100 text-orange-600"
          change="+15.3% this month"
        />

        <StatCard
          title="Total Revenue"
          value="₹8,50,000"
          icon={IndianRupee}
          color="bg-green-100 text-green-600"
          change="+10.8% this month"
        />

      </div>

    </div>
  );
};

export default Dashboard;
