import {
  BarChart3,
  BookOpen,
  ChevronRight,
  GraduationCap,
  Home,
  Menu,
  Plus,
  Settings,
  Users,
  X,
} from "lucide-react";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const AdminSidebar = () => {
  const { adm, logout } = useAuth();

  const navigate = useNavigate();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [activeItem, setActiveItem] = useState("dashboard");
  const menuItems = [
    {
      id: "home",
      label: "Home",
      icon: Home,
      route: "/",
      description: "Back to home",
    },
    {
      id: "dashboard",
      label: "Dashboard",
      icon: GraduationCap,
      route: "dashboard",
      description: "Overview & Analytics",
    },
    {
      id: "courses",
      label: "My Courses",
      icon: BookOpen,
      route: "mycourses",
      description: "Manage your courses",
    },
    {
      id: "students",
      label: "Enrolled Students",
      icon: Users,
      route: "enrolled-students",
      description: "Student management",
    },
    {
      id: "add-course",
      label: "Add Course",
      icon: Plus,
      route: "commingsoon",
      description: "Create new course",
    },

    {
      id: "analytics",
      label: "Analytics",
      icon: BarChart3,
      route: "commingsoon",
      description: "Performance metrics",
    },
    {
      id: "settings",
      label: "Settings",
      icon: Settings,
      route: "commingsoon",
      description: "Account settings",
    },
    {
      id: "logout",
      onClick: logout,
      label: "Logout",
      icon: X,
    },
  ];
  let [user, setUser] = useState(null);
  useEffect(() => {
    let u = localStorage.getItem("user");
    console.log(JSON.parse(u));
    setUser(JSON.parse(u));
  }, []);
  useEffect(() => {
    console.log("User updated:", user);
  }, [user]);

  const handleItemClick = (itemId, route, on) => {
    if (on) {
      on(); // actually call the function you passed
      return;
    }
    setActiveItem(itemId);
    // Here you would typically handle navigation
    navigate(route);
    console.log(`Navigating to: ${route}`);
  };

  return (
    <div
      className={`bg-slate-900 text-white h-screen transition-all duration-300 ${
        isCollapsed ? "w-16" : "w-64"
      } flex flex-col shadow-xl`}
    >
      {/* Header */}
      <div className="p-4 border-b border-slate-700 flex items-center justify-between">
        {!isCollapsed && (
          <div className="flex items-center space-x-2">
            <GraduationCap className="h-8 w-8 text-blue-400" />
            <span className="text-lg font-bold">EduPanel</span>
          </div>
        )}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-2 hover:bg-slate-800 rounded-lg transition-colors"
        >
          {isCollapsed ? (
            <Menu className="h-5 w-5" />
          ) : (
            <X className="h-5 w-5" />
          )}
        </button>
      </div>

      {/* User Profile */}
      {!isCollapsed && (
        <div className="p-4 border-b border-slate-700">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
              {user?.name
                ? user.name
                    .split(" ")
                    .map((e) => e.charAt(0))
                    .join("")
                    .toUpperCase()
                : "EDU"}
            </div>
            <div>
              <p className="font-medium">{user?.name || "Loading..."}</p>
              <p className="text-xs text-slate-400">Premium Educator</p>
            </div>
          </div>
        </div>
      )}

      {/* Navigation Menu */}
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeItem === item.id;

          return (
            <div key={item.id} className="relative">
              <button
                onClick={() =>
                  handleItemClick(item.id, item.route, item.logout)
                }
                className={`w-full flex items-center space-x-3 px-3 py-3 rounded-lg transition-all duration-200 group
                  ${
                    item.id === "logout"
                      ? "bg-red-600 hover:bg-red-700 text-white"
                      : isActive
                      ? "bg-blue-600 text-white shadow-lg"
                      : "text-slate-300 hover:bg-slate-800 hover:text-white"
                  }
                `}
              >
                <Icon
                  className={`h-5 w-5 flex-shrink-0 ${
                    isActive
                      ? "text-white"
                      : "text-slate-400 group-hover:text-white"
                  }`}
                />



                {!isCollapsed && (
                  <>
                    <div className="flex-1 text-left">
                      <p className="font-medium" onClick={item.id=="logout"?logout:""}>{item.label}</p>
                      <p className="text-xs opacity-75">{item.description}</p>
                    </div>
                    <ChevronRight
                      className={`h-4 w-4 transition-transform ${
                        isActive ? "rotate-90" : "group-hover:translate-x-1"
                      }`}
                    />
                  </>
                )}
              </button>

              {/* Tooltip for collapsed state */}
              {isCollapsed && (
                <div className="absolute left-16 top-1/2 transform -translate-y-1/2 bg-slate-800 text-white px-3 py-2 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-50 whitespace-nowrap">
                  <div className="font-medium">{item.label}</div>
                  <div className="text-xs text-slate-300">
                    {item.description}
                  </div>
                  <div className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-1 w-2 h-2 bg-slate-800 rotate-45"></div>

                </div>
                
              )}
            </div>
          );
        })}

      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-slate-700">
        {!isCollapsed ? (
          <div className="text-center">
            <p className="text-xs text-slate-400">Educator Dashboard</p>
            <p className="text-xs text-slate-500">v2.1.0</p>
          </div>
        ) : (
          <div className="w-full h-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"></div>
        )}
      </div>
    </div>
  );
};

export default AdminSidebar;
