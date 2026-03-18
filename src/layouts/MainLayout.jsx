import { NavLink } from "react-router-dom";

const MainLayout = ({ children }) => {
    return (
        <div className="min-h-screen bg-gray-100">

            {/* Navbar */}
            <nav className="bg-white shadow px-6 py-4 flex justify-between items-center">

                <h1 className="text-xl font-bold">🍔 School Canteen</h1>

                <div className="flex gap-6">
                    <NavLink
                        to="/"
                        className={({ isActive }) =>
                            isActive ? "text-blue-600 font-semibold" : "text-gray-600"
                        }
                    >
                        Snacks
                    </NavLink>

                    <NavLink
                        to="/students"
                        className={({ isActive }) =>
                            isActive ? "text-blue-600 font-semibold" : "text-gray-600"
                        }
                    >
                        Students
                    </NavLink>

                    <NavLink
                        to="/create-student"
                        className={({ isActive }) =>
                            isActive ? "text-blue-600 font-semibold" : "text-gray-600"
                        }
                    >
                        Add Student
                    </NavLink>
                </div>
            </nav>

            {/* Page Content */}
            <div className="p-6">{children}</div>
        </div>
    );
};

export default MainLayout;