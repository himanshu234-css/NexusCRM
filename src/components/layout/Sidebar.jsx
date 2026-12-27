
import { useState } from "react";
import {
  LayoutDashboard,
  Users,
  Contact,
  BriefcaseBusiness,
  CalendarDays,
  Settings,
  ChartNoAxesCombined,
} from "lucide-react";

const Sidebar = () => {

  const [activeItem, setActiveItem] = useState("Dashboard");

  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Leads", icon: Users },
    { name: "Contacts", icon: Contact },
    { name: "Deals", icon: BriefcaseBusiness },
    { name: "Activities", icon: CalendarDays },
    { name: "Reports", icon: ChartNoAxesCombined },
  ];

  return (
    <aside className="w-64 min-h-screen bg-white border-r border-gray-200 p-5">

      <h1 className="text-2xl font-bold text-blue-600 mb-10">
        NexusCRM
      </h1>

      <nav className="space-y-2">

        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.name}
              onClick={() => setActiveItem(item.name)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition
                ${
                  activeItem === item.name
                    ? "bg-blue-50 text-blue-600"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
            >
              <Icon size={20} />

              {item.name}
            </button>
          );
        })}

      </nav>

      <div className="mt-10 border-t pt-5">
        <button className="flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-100 rounded-lg w-full">
          <Settings size={20} />
          Settings
        </button>
      </div>

    </aside>
  );
};

export default Sidebar;
