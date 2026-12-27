
import { Search, Bell, ChevronDown } from "lucide-react";

const Navbar = () => {

  return (
    <header className="h-20 bg-white border-b border-gray-200 px-8 flex items-center justify-between">

      <div>
        <h2 className="text-xl font-bold text-gray-800">
          Dashboard
        </h2>

        <p className="text-sm text-gray-500">
          Welcome back! Here's your sales overview.
        </p>
      </div>

      <div className="flex items-center gap-6">

        <div className="relative">

          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            placeholder="Search anything..."
            className="w-64 pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500"
          />

        </div>

        {/* Notification */}
        <button className="relative text-gray-500 hover:text-blue-600">
          <Bell size={22} />

          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
        </button>

        {/* User Profile */}
        <div className="flex items-center gap-3 cursor-pointer">

          <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
            HS
          </div>

          <div>
            <p className="text-sm font-semibold text-gray-800">
              Himanshu
            </p>

            <p className="text-xs text-gray-500">
              Administrator
            </p>
          </div>

          <ChevronDown size={18} className="text-gray-400" />

        </div>

      </div>

    </header>
  );
};

export default Navbar;
