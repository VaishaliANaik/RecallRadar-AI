
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import axios from "axios";

import API from "../../services/api";
import "./SupplierDashboard.css";
import "./SupplierProfile.css";

function SupplierProfile() {

    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await API.get("/auth/me");

                const user = response.data.user;

                if (user.role !== "supplier") {
                    toast.error("Supplier access only");
                    return;
                }

                setProfile(user);

            } catch (error) {
                console.error("PROFILE ERROR:", error);

                if (axios.isAxiosError(error)) {
                    toast.error(
                        error.response?.data?.message ||
                        "Unable to load supplier profile"
                    );
                } else {
                    toast.error("Something went wrong");
                }
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, []);

    if (loading) {
        return <p>Loading supplier profile...</p>;
    }

    if (!profile) {
        return <p>Unable to display supplier profile.</p>;
    }

    const profileFields = [
        { label: "Full Name", value: profile.name },
        { label: "Email Address", value: profile.email },
        { label: "Phone Number", value: profile.phone },
        { label: "Address", value: profile.address },
        { label: "GST Number", value: profile.gst_number },
        { label: "Account Role", value: profile.role },
        { label: "Account Status", value: profile.status }
    ];

    return (
        <div className="supplier-profile-page">

            <header className="supplier-topbar">
                <div>
                    <h1 className="supplier-page-title">
                        My Profile
                    </h1>

                    <p className="supplier-welcome">
                        View your supplier account information.
                    </p>
                </div>
            </header>

            <section className="supplier-profile-card">

                <div className="supplier-profile-heading">

                    <div className="supplier-profile-avatar">
                        {profile.name?.charAt(0).toUpperCase()}
                    </div>

                    <div>
                        <h2>{profile.name}</h2>
                        <p>Supplier Account</p>
                    </div>

                </div>

                <div className="supplier-profile-details">

                    {profileFields.map((field) => (
                        <div
                            className="supplier-profile-field"
                            key={field.label}
                        >
                            <label>{field.label}</label>

                            <p>
                                {field.value || "Not provided"}
                            </p>
                        </div>
                    ))}

                </div>

            </section>

        </div>
    );
}

export default SupplierProfile;
