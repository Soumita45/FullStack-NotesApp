import { FileText, User, Home } from "lucide-react";

const Dashbord = ({ notes  }) => {
  return (
    <div className="space-y-4 lg:space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
        
        <div className="bg-white p-6 rounded-lg shadow border">
          <p className="text-gray-500 text-sm">Total Notes</p>
          <p className="text-3xl font-bold text-indigo-600">{notes.length}</p>
          <FileText className="text-indigo-600 mt-2" size={32} />
        </div>

        <div className="bg-white p-6 rounded-lg shadow border">
          <p className="text-gray-500 text-sm">Profile Status</p>
          <p className="text-3xl font-bold text-green-600">Active</p>
          <User className="text-green-600 mt-2" size={32} />
        </div>

        <div className="bg-white p-6 rounded-lg shadow border">
          <p className="text-gray-500 text-sm">Last Login</p>
          <p className="text-lg font-semibold text-gray-700">Today</p>
          <Home className="text-blue-600 mt-2" size={32} />
        </div>
      </div>
    </div>
  );
};

export default Dashbord;
