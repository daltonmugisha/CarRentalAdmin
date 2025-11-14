import { useState } from "react";
import {
  Home,
  Car,
  Truck,
  Users,
  CreditCard,
  Settings,
  ListChecks,
  MapPin,
  FileText,
  LogOut,
  ChevronRight,
  ChevronDown,
} from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";

export default function Sidebar() {
  const [openMenus, setOpenMenus] = useState({});
  const navigate = useNavigate();

  const toggleMenu = (menu) => {
    setOpenMenus((prev) => ({ ...prev, [menu]: !prev[menu] }));
  };

  const handleLogout = () => {
    navigate("/");
  };

  const menus = [
    { name: "Dashboard", icon: <Home size={16} />, link: "/dashboard" },
    {
      name: "Cars Management",
      icon: <Car size={16} />,
      subMenus: [
        { name: "For Sale", link: "/cars/sale" },
        { name: "For Rent", link: "/cars/rent" },
        { name: "Pending Approval", link: "/cars/pending" },
        { name: "Maintenance Logs", link: "/cars/maintenance" },
      ],
    },
    {
      name: "Ride Management",
      icon: <Truck size={16} />,
      subMenus: [
        { name: "Drivers", link: "/taxi/drivers" },
        { name: "Vehicles", link: "/taxi/vehicles" },
        { name: "Trips", link: "/taxi/trips" },
        { name: "Earnings Reports", link: "/taxi/earnings" },
        { name: "Driver Ratings", link: "/taxi/ratings" },
      ],
    },
    {
      name: "Users Management",
      icon: <Users size={16} />,
      subMenus: [
        { name: "Riders", link: "/users/riders" },
        { name: "Buyers", link: "/users/buyers" },
        { name: "Renters", link: "/users/renters" },
        { name: "Drivers", link: "/users/drivers" },
      ],
    },
    { name: "Bookings Management", icon: <ListChecks size={16} />, link: "/bookings" },
    { name: "Payments Management", icon: <CreditCard size={16} />, link: "/payments" },
    { name: "Trips Management", icon: <MapPin size={16} />, link: "/trips" },
    {
      name: "Analytics",
      icon: <FileText size={16} />,
      subMenus: [
        { name: "Revenue", link: "/analytics/revenue" },
        { name: "Top Cars", link: "/analytics/top-cars" },
        { name: "Peak Hours", link: "/analytics/peak-hours" },
        { name: "User Growth", link: "/analytics/users" },
      ],
    },
    {
      name: "Settings",
      icon: <Settings size={16} />,
      subMenus: [
        { name: "Prices & Commissions", link: "/settings/prices" },
        { name: "Taxes & Fees", link: "/settings/taxes" },
        { name: "Notifications", link: "/settings/notifications" },
        { name: "Profile", link: "/settings/profile" },
      ],
    },
  ];

  return (
    <div className="w-64 bg-[#21292B] text-gray-200 h-screen flex flex-col justify-between p-4">
      {/* PROFILE */}
      <div className="mb-4 flex flex-col items-center">
        <div className="w-16 h-16 rounded-full overflow-hidden mb-2 border-2 border-white p-1">
          <img
            src="/profile.png"
            alt="Mugabo Steve"
            className="w-full h-full object-cover rounded-full"
          />
        </div>
        <p className="font-semibold text-white text-sm">Mugabo Steve</p>
        <p className="text-gray-400 text-xs">Super Admin</p>
      </div>

      {/* NAV */}
      <nav className="flex-1 overflow-y-auto scrollbar-thin">
        {menus.map((menu, idx) => (
          <div key={idx} className="mb-1">
            {menu.subMenus ? (
              <>
                <div
                  onClick={() => toggleMenu(menu.name)}
                  className="flex items-center justify-between px-2 py-2 rounded cursor-pointer transition-all text-sm hover:bg-[#383838]"
                >
                  <div className="flex items-center gap-2">
                    {menu.icon}
                    <span>{menu.name}</span>
                  </div>
                  {openMenus[menu.name] ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                </div>
                {openMenus[menu.name] && (
                  <div className="ml-6 mt-1 flex flex-col gap-1">
                    {menu.subMenus.map((sub, subIdx) => (
                      <NavLink
                        key={subIdx}
                        to={sub.link}
                        className={({ isActive }) =>
                          `px-2 py-1 rounded text-sm transition-all ${
                            isActive ? "bg-[#404040] text-white font-bold" : "hover:bg-[#383838]"
                          }`
                        }
                      >
                        {sub.name}
                      </NavLink>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <NavLink
                to={menu.link}
                className={({ isActive }) =>
                  `flex items-center gap-2 px-2 py-2 rounded text-sm transition-all ${
                    isActive ? "bg-[#404040] text-white font-bold" : "hover:bg-[#383838]"
                  }`
                }
              >
                {menu.icon}
                <span>{menu.name}</span>
              </NavLink>
            )}
          </div>
        ))}
      </nav>

      {/* LOGOUT */}
      <div className="mt-4">
        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 px-2 py-2 rounded hover:bg-red-600 transition text-sm text-red-400 font-medium"
        >
          <LogOut size={16} />
          Logout
        </button>
        <p className="text-gray-500 text-xs mt-2 text-center">Version 1.0</p>
      </div>
    </div>
  );
}
