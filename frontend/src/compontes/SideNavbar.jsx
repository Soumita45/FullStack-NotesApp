import { Home, User, FileText, LogOut, Menu, X } from "lucide-react";
import { useState } from "react";
import { useSelector } from "react-redux";
import Dashbord from "./Dashbord";
import Notes from "./main/Notes";
import LogoutModal from "./LogoutModal";

const SideNavbar = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [activeTab, setActiveTab] = useState("notes");
const[logout,setLogout]=useState(false)
   
   const user=localStorage.getItem("user")
   const name=localStorage.getItem("name")
    const getInitials = (name = "") => {
        return name
            .trim()
            .split(" ")
            .slice(0, 2)
            .map(word => word[0])
            .join("")
            .toUpperCase();
    };

    const { notes } = useSelector(
            (state) => state.notes
        );
    
    return (
        <div className="flex h-screen bg-gray-50">

            {/* Mobile Menu Button */}
            <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden fixed top-4 left-4 z-40 bg-indigo-600 text-white p-2 rounded"
            >
                <Menu size={20} />
            </button>

            {/* Overlay (mobile) */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-30 lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <div
                className={`
          fixed lg:relative z-40
          h-screen w-64
          bg-gradient-to-b from-indigo-600 to-indigo-800 text-white
          transition-transform duration-300
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
          flex flex-col
        `}
            >
                <div className="p-4 border-b border-indigo-500 flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-indigo-900 
                  flex items-center justify-center 
                  font-bold text-white text-lg">
                        {getInitials(name)}
                    </div>
                    {/* User Info */}
                    <div className="flex-1">
                        <h2 className="text-sm font-semibold">{name}</h2>
                        <p className="text-xs text-indigo-200 truncate">
                            {user}
                        </p>
                    </div>

                    {/* Close button (mobile only) */}
                    <button
                        onClick={() => setSidebarOpen(false)}
                        className="lg:hidden text-white"
                    >
                        <X size={18} />
                    </button>
                </div>

                <nav className="flex-1 pt-8 ">
                    <div className="flex flex-col gap-3 ">
                        <button
                            onClick={() => setActiveTab("dashboard")}
                            className={` w-full flex items-center gap-3 p-3 rounded-lg transition nav-btn ${activeTab === "dashboard" && "bg-indigo-700"}`}
                        >
                            <Home size={18} /> Dashboard
                        </button>

                        <button
                            onClick={() => setActiveTab("profile")}
                            className={`w-full flex items-center gap-3 p-3 rounded-lg transition nav-btn ${activeTab === "profile" && "bg-indigo-700"}`}
                        >
                            <User size={18} /> Profile
                        </button>

                        <button
                            onClick={() => setActiveTab("notes")}
                            className={`w-full flex items-center gap-3 p-3 rounded-lg transition nav-btn ${activeTab === "notes" && "bg-indigo-700"}`}
                        >
                            <FileText size={18} /> Notes
                        </button>
                    </div>
                </nav>

                <div className="p-4 border-t border-indigo-500">
                    <button onClick={()=>setLogout(true)}
                     className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-red-600 transition">
                        <LogOut size={18} /> Logout
                    </button>
                </div>
            </div>

            {/* MAIN CONTENT */}
            <div className="flex-1 p-6">
                <h1 className="text-2xl font-bold capitalize mb-4">
                    {activeTab}
                </h1>

                <div className="bg-white p-6 rounded shadow">
                    {activeTab === "dashboard" && <Dashbord  notes={notes}/>}
                    {activeTab === "notes" && <Notes />}
                    {activeTab === "profile" && <div>Profile Content</div>}
                </div>
            </div>
            {logout && <LogoutModal setLogout={setLogout}/>}
        </div>
    );
};

export default SideNavbar;
