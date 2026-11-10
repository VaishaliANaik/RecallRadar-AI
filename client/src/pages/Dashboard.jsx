
// import { useEffect, useState } from "react";

// import {
//     useNavigate,
//     Link,
//     Outlet
// } from "react-router-dom";

// import {
//     getCurrentAdmin,
//     logoutAdmin
// } from "../services/authService";

// import { toast } from "react-toastify";

// function Dashboard() {

//     const navigate = useNavigate();

//     const [admin, setAdmin] = useState(null);
//     const [loading, setLoading] = useState(true);

//     // =====================================
//     // VERIFY ADMIN AUTHENTICATION
//     // =====================================

//     useEffect(() => {

//         const checkAdmin = async () => {

//             try {

//                 const response = await getCurrentAdmin();

//                 const loggedInAdmin = response.data.user;

//                 // Verify actual database role
//                 const allowedRoles = ["admin", "super_admin"];

//                 if (
//                     !response.data.success ||
//                     !allowedRoles.includes(loggedInAdmin?.role)
//                 ) {
//                     toast.error("Admin access required");

//                     navigate("/login", {
//                         replace: true
//                     });

//                     return;
//                 }

//                 setAdmin(loggedInAdmin);

//             } catch (error) {

//                 console.error("Admin authentication failed:", error);

//                 toast.error("Please login again");

//                 navigate("/login", {
//                     replace: true
//                 });

//             } finally {

//                 setLoading(false);

//             }

//         };

//         checkAdmin();

//     }, [navigate]);


//     // =====================================
//     // LOGOUT
//     // =====================================

//     const handleLogout = async () => {

//         try {

//             await logoutAdmin();

//             toast.success("Logged out successfully");

//             navigate("/login", {
//                 replace: true
//             });

//         } catch (error) {

//             console.error("Logout error:", error);

//             toast.error("Logout failed");

//         }

//     };


//     // =====================================
//     // LOADING
//     // =====================================

//     if (loading) {
//         return <h2>Verifying Admin...</h2>;
//     }

//     if (!admin) {
//         return null;
//     }


//     // =====================================
//     // DASHBOARD UI
//     // =====================================

//     return (

//         <div className="dashboard-layout">

//             <aside className="sidebar">

//                 <h2>RecallRadar AI</h2>

//                 <nav>

//                     <Link to="/dashboard">
//                         Dashboard
//                     </Link>

//                     <Link to="/dashboard/products">
//                         Products
//                     </Link>

//                     <Link to="/dashboard/suppliers">
//                         Suppliers
//                     </Link>

//                     <Link to="/dashboard/batches">
//                         Batches
//                     </Link>

//                 </nav>

//                 <button onClick={handleLogout}>
//                     Logout
//                 </button>

//             </aside>


//             <main className="dashboard-content">

//                 <header className="dashboard-header">

//                     <h2>Welcome, {admin.name}</h2>

//                     <p>{admin.email}</p>

//                 </header>

//                 <Outlet context={{ admin }} />

//             </main>

//         </div>

//     );

// }

// export default Dashboard;




import "./Dashboard.css";
import { useEffect, useState } from "react";
import { useNavigate, Link, Outlet } from "react-router-dom";

import {
  getCurrentAdmin,
  logoutAdmin
} from "../services/authService";

import { toast } from "react-toastify";

function Dashboard() {

  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // ADMIN AUTHENTICATION
  useEffect(() => {

    const checkAdmin = async () => {

      try {

        const response = await getCurrentAdmin();

        console.log("API Response:", response.data);

        if (!response.data.success) {
          throw new Error("Authentication failed");
        }

        const currentUser = response.data.user;

        const allowedRoles = ["admin", "super_admin"];

        if (!allowedRoles.includes(currentUser?.role)) {

          toast.error("Admin access required");

          navigate("/login", { replace: true });

          return;
        }

        setUser(currentUser);

      } catch (error) {

        console.error("Admin authentication failed:", error);

        toast.error("Please login again");

        navigate("/login", { replace: true });

      } finally {

        setLoading(false);

      }
    };

    checkAdmin();

  }, [navigate]);


  // LOGOUT
  const handleLogout = async () => {

    try {

      await logoutAdmin();

      toast.success("Logged out successfully");

      navigate("/login", { replace: true });

    } catch (error) {

      console.error("Logout error:", error);

      toast.error("Logout failed");

    }
  };


  // LOADING
  if (loading) {
    return <h2>Verifying Admin...</h2>;
  }

  if (!user) {
    return null;
  }


  // DASHBOARD UI
  return (

    <div className="dashboard-layout">

      <aside className="sidebar">

        <h2>RecallRadar AI</h2>

        <nav>

          <Link to="/dashboard">
            Dashboard
          </Link>

          <Link to="/dashboard/products">
            Products
          </Link>

          <Link to="/dashboard/suppliers">
            Suppliers
          </Link>

          <Link to="/dashboard/batches">
            Batches
          </Link>

          <Link to="/dashboard/return-requests">
            Return Requests
          </Link>

          <Link to="/dashboard/profile">Profile</Link>

        </nav>

        <button onClick={handleLogout}>
          Logout
        </button>

      </aside>


      <main className="dashboard-content">

        <header className="dashboard-header">

          <h2>Welcome, {user.name}</h2>

          <p>{user.email}</p>

        </header>

        <Outlet context={{ user }} />

      </main>

    </div>

  );
}

export default Dashboard;



