
import Sidebar from "./components/layout/Sidebar";
import Navbar from "./components/layout/Navbar";

function App() {
  return (
    <div className="flex min-h-screen bg-gray-50">

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 min-w-0">

        {/* Navbar */}
        <Navbar />

        {/* Page Content */}
        <main className="p-8">
          <h1 className="text-2xl font-bold text-gray-800">
            Dashboard Overview
          </h1>

          <p className="text-gray-500 mt-2">
            Welcome to your NexusCRM dashboard.
          </p>
        </main>

      </div>
    </div>
  );
}

export default App;
