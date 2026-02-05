import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logoutUser } from "../features/userSlice";



export default function LogoutModal({ setLogout }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await dispatch(logoutUser());
    setLogout(false);
    navigate("/");
  };

  return (
    <div className="fixed inset-0 z-40 min-h-full flex items-center">
      {/* overlay */}
      <div
        className="fixed inset-0 bg-black/50 cursor-pointer"
        onClick={() => setLogout(false)}
      ></div>

      {/* Modal */}
      <div className="relative w-full p-4">
        <div className="w-full bg-white dark:bg-gray-800 rounded-xl mx-auto max-w-sm">
          <div className="p-6 text-center">
            <h2 className="text-xl font-bold dark:text-white">
              Logout
            </h2>
            <p className="text-gray-500 mt-2">
              Are you sure you want to logout?
            </p>
          </div>

          <div className="border-t dark:border-gray-700"></div>

          <div className="px-6 py-4 grid grid-cols-2 gap-3">
            <button
              onClick={() => setLogout(false)}
              className="py-2 rounded-lg border text-gray-700 dark:text-gray-200 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              Cancel
            </button>

            <button
              onClick={handleLogout}
              className="py-2 rounded-lg bg-red-600 text-white hover:bg-red-500"
            >
              Confirm
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
