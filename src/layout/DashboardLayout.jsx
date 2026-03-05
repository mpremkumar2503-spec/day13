import { NavLink, Outlet } from "react-router-dom";

function DashboardLayout() {
  return (
    <div className="flex h-screen">

      {/* Sidebar */}
      <div className="w-64 bg-gray-800 text-white p-5">

        <h2 className="text-2xl font-bold mb-6">Dashboard</h2>

        <nav className="flex flex-col gap-4">

          <NavLink
            to="home"
            className={({ isActive }) =>
              isActive ? "text-yellow-400" : ""
            }
          >
            Home
          </NavLink>

          <NavLink
            to="profile"
            className={({ isActive }) =>
              isActive ? "text-yellow-400" : ""
            }
          >
            Profile
          </NavLink>

        </nav>

      </div>

      {/* Content */}
      <div className="flex-1 p-10 bg-gray-100">
        <Outlet />
      </div>

    </div>
  );
}

export default DashboardLayout;