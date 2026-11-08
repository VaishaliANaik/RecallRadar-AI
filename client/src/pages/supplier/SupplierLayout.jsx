
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import API from "../../services/api";

function SupplierLayout() {
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await API.post("/auth/logout");

            toast.success("Logged out successfully");

            navigate("/", { replace: true });
        } catch (error) {
            console.error("Supplier logout error:", error);
            toast.error("Unable to logout. Please try again.");
        }
    };

    return (
        <div className="supplier-dashboard">

            {/* SIDEBAR */}
            <aside className="supplier-sidebar">

                <div className="supplier-brand">
                    <div className="supplier-brand-icon">
                        ◈
                    </div>

                    <div className="supplier-brand-text">
                        <h2>RecallRadar AI</h2>
                        <p>Supplier Portal</p>
                    </div>
                </div>

                <nav className="supplier-nav">

                    <NavLink
                        to="/supplier/dashboard"
                        end
                        className={({ isActive }) =>
                            `supplier-nav-link ${isActive ? "active" : ""}`
                        }
                    >
                        <span className="supplier-nav-icon">⌂</span>
                        <span className="supplier-nav-label">
                            Dashboard
                        </span>
                    </NavLink>

                    <NavLink
                        to="/supplier/profile"
                        className={({ isActive }) =>
                            `supplier-nav-link ${isActive ? "active" : ""}`
                        }
                    >
                        <span className="supplier-nav-icon">♙</span>
                        <span className="supplier-nav-label">
                            My Profile
                        </span>
                    </NavLink>

                    <NavLink
                        to="/supplier/batches"
                        className={({ isActive }) =>
                            `supplier-nav-link ${isActive ? "active" : ""}`
                        }
                    >
                        <span className="supplier-nav-icon">▣</span>
                        <span className="supplier-nav-label">
                            My Batches
                        </span>
                    </NavLink>

                    <NavLink
                        to="/supplier/returns"
                        className={({ isActive }) =>
                            `supplier-nav-link ${isActive ? "active" : ""}`
                        }
                    >
                        <span className="supplier-nav-icon">↶</span>
                        <span className="supplier-nav-label">
                            Return Requests
                        </span>
                    </NavLink>

                </nav>

                <div className="supplier-sidebar-bottom">
                    <button
                        className="supplier-logout"
                        onClick={handleLogout}
                    >
                        <span className="supplier-nav-icon">⇥</span>
                        <span className="supplier-logout-label">
                            Logout
                        </span>
                    </button>
                </div>

            </aside>

            {/* PAGE CONTENT */}
            <main className="supplier-main">
                <Outlet />
            </main>

        </div>
    );
}

export default SupplierLayout;
