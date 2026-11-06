// import { Link } from "react-router-dom";
// import "./Welcome.css";

// function Welcome() {
//     return (
//         <div className="welcome-container">

//             <div className="welcome-content">

//                 <h1>RecallRadar AI</h1>

//                 <p className="welcome-subtitle">
//                     Smart Product Quality & Traceability Management
//                 </p>

//                 <h2>Welcome Back!</h2>

//                 <p className="choose-role">
//                     Please select how you want to continue
//                 </p>

//                 <div className="role-container">

//                     {/* Admin Card */}
//                     <div className="role-card">

//                         <div className="role-icon">
//                             🛡️
//                         </div>

//                         <h3>Admin</h3>

//                         <p>
//                             Manage products, suppliers,
//                             batches and platform operations.
//                         </p>

//                         <Link
//                             to="/login"
//                             className="role-button"
//                         >
//                             Login as Admin
//                         </Link>

//                     </div>

//                     {/* Supplier Card */}
//                     <div className="role-card">

//                         <div className="role-icon">
//                             📦
//                         </div>

//                         <h3>Supplier</h3>

//                         <p>
//                             Access your supplier account
//                             and monitor your batches.
//                         </p>

//                         <Link
//                             to="/supplier/login"
//                             className="role-button"
//                         >
//                             Login as Supplier
//                         </Link>

//                     </div>

//                 </div>

//                 <p className="welcome-footer">
//                     RecallRadar AI © 2026
//                 </p>

//             </div>

//         </div>
//     );
// }

// export default Welcome;


import { Link } from "react-router-dom";
import "./Welcome.css";

export default function Welcome() {
    return (
        <div className="welcome-container">

            <div className="welcome-content">

                <header className="welcome-nav">

                    <Link to="/" className="welcome-brand">
                        ✦ RecallRadar AI
                    </Link>

                    <nav
                        aria-label="Account navigation"
                        className="welcome-actions"
                    >
                        <Link
                            to="/login"
                            className="welcome-nav-login"
                        >
                            Admin Login
                        </Link>

                        <Link
                            to="/signup"
                            className="welcome-nav-signup"
                        >
                            Admin Sign Up
                        </Link>
                    </nav>

                </header>

                <section className="welcome-hero">

                    <span className="welcome-eyebrow">
                        SMART PRODUCT TRACEABILITY
                    </span>

                    <h1>
                        Know your products.
                        <br />
                        <span>Manage with confidence.</span>
                    </h1>

                    <p className="welcome-subtitle">
                        Manage product quality, suppliers and batches
                        in one connected workspace.
                    </p>

                    <h2>Choose how to continue</h2>

                    <div className="role-container">

                        {/* Admin */}
                        <article className="role-card">

                            <div className="role-icon">🛡️</div>

                            <h3>Administrator</h3>

                            <p>
                                Manage products, suppliers, batches
                                and platform operations.
                            </p>

                            <Link
                                to="/login"
                                className="role-button"
                            >
                                Admin Login
                            </Link>

                            <Link
                                to="/signup"
                                className="role-secondary"
                            >
                                Have an invitation? Sign up
                            </Link>

                        </article>

                        {/* Supplier */}
                        <article className="role-card">

                            <div className="role-icon">📦</div>

                            <h3>Supplier</h3>

                            <p>
                                Access your existing supplier account
                                and monitor your batches.
                            </p>

                            <Link
                                to="/supplier/login"
                                className="role-button"
                            >
                                Supplier Login
                            </Link>

                        </article>

                    </div>

                </section>

                <footer className="welcome-footer">
                    RecallRadar AI © 2026
                </footer>

            </div>

        </div>
    );
}
