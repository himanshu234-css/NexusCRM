
const StatCard = ({ title, value, icon: Icon, color, change }) => {
  return (
    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">

      {/* Card Header */}
      <div className="flex items-center justify-between">

        <p className="text-sm font-medium text-gray-500">
          {title}
        </p>

        <div className={`p-3 rounded-lg ${color}`}>
          <Icon size={22} />
        </div>

      </div>

      {/* Card Value */}
      <h2 className="text-2xl font-bold text-gray-800 mt-4">
        {value}
      </h2>

      {/* Growth */}
      <p className="text-sm text-green-600 mt-2">
        {change}
      </p>

    </div>
  );
};

export default StatCard;
