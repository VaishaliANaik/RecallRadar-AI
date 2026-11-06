
import { Link } from "react-router-dom";

function SupplierDashboard() {
    return (
        <div className="dashboard-layout">
            <h1>Supplier Dashboard</h1>
            <p>Welcome to RecallRadar AI Supplier Portal.</p>

            <Link to="/">Logout</Link>
        </div>
    );
}

export default SupplierDashboard;
