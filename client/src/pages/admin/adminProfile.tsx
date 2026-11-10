
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import axios from "axios";

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  IconButton,
  InputAdornment,
} from "@mui/material";

import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import LockResetIcon from "@mui/icons-material/LockReset";

import API from "../../services/api";

import "./AdminProfile.css";

interface Admin {
  id: number;
  name: string;
  email: string;
  phone?: string;
  address?: string;
  role: string;
  status: string;
}

function AdminProfile() {
  const [profile, setProfile] = useState<Admin | null>(null);
  const [loading, setLoading] = useState(true);

  const [currentDialog, setCurrentDialog] = useState(false);
  const [newDialog, setNewDialog] = useState(false);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [updatingPassword, setUpdatingPassword] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await API.get("/auth/me");
        const user = response.data.user;

        if (!["admin", "super_admin"].includes(user.role)) {
          toast.error("Admin access only");
          return;
        }

        setProfile(user);
      } catch (error) {
        console.error("ADMIN PROFILE ERROR:", error);

        if (axios.isAxiosError(error)) {
          toast.error(
            error.response?.data?.message ||
              "Unable to load admin profile"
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

  const resetPasswordFields = () => {
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setShowCurrentPassword(false);
    setShowNewPassword(false);
    setShowConfirmPassword(false);
  };

  const closePasswordDialogs = () => {
    setCurrentDialog(false);
    setNewDialog(false);
    resetPasswordFields();
  };

  const handleCurrentPasswordContinue = async () => {
    if (!currentPassword.trim()) {
      toast.error("Please enter your current password");
      return;
    }

    try {
      // Admin password verification endpoint needs to be implemented.
      await API.post("/admin/profile/verify-password", {
        currentPassword,
      });

      setCurrentDialog(false);
      setNewDialog(true);

      toast.success("Current password verified");
    } catch (error) {
      if (axios.isAxiosError(error)) {
        toast.error(
          error.response?.data?.message ||
            "Incorrect current password"
        );
      } else {
        toast.error("Unable to verify password");
      }
    }
  };

  const handlePasswordUpdate = async () => {
    if (!newPassword || !confirmPassword) {
      toast.error("Please fill in all password fields");
      return;
    }

    if (newPassword.length < 8) {
      toast.error("New password must contain at least 8 characters");
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error("New passwords do not match");
      return;
    }

    if (currentPassword === newPassword) {
      toast.error("New password must be different from current password");
      return;
    }

    try {
      setUpdatingPassword(true);

      const response = await API.put("/admin/profile/change-password", {
        currentPassword,
        newPassword,
      });

      toast.success(
        response.data.message || "Password updated successfully"
      );

      closePasswordDialogs();
    } catch (error) {
      if (axios.isAxiosError(error)) {
        toast.error(
          error.response?.data?.message ||
            "Unable to update password"
        );
      } else {
        toast.error("Something went wrong");
      }
    } finally {
      setUpdatingPassword(false);
    }
  };

  if (loading) {
    return <p>Loading admin profile...</p>;
  }

  if (!profile) {
    return <p>Unable to display admin profile.</p>;
  }

  const profileFields = [
    { label: "Full Name", value: profile.name },
    { label: "Email Address", value: profile.email },
    { label: "Phone Number", value: profile.phone },
    { label: "Address", value: profile.address },
    { label: "Account Role", value: profile.role },
    { label: "Account Status", value: profile.status },
  ];

  return (
    <div className="admin-profile-page">
      <header className="admin-topbar">
        <div>
          <h1 className="admin-page-title">My Profile</h1>
          <p className="admin-welcome">
            View your administrator account information.
          </p>
        </div>
      </header>

      <section className="admin-profile-card">
        <div className="admin-profile-heading">
          <div className="admin-profile-avatar">
            {profile.name?.charAt(0).toUpperCase()}
          </div>

          <div>
            <h2>{profile.name}</h2>
            <p>Administrator Account</p>
          </div>
        </div>

        <div className="admin-profile-details">
          {profileFields.map((field) => (
            <div className="admin-profile-field" key={field.label}>
              <label>{field.label}</label>
              <p>{field.value || "Not provided"}</p>
            </div>
          ))}
        </div>

        <div className="admin-password-action">
          <Button
            variant="contained"
            startIcon={<LockResetIcon />}
            onClick={() => setCurrentDialog(true)}
          >
            Change Password
          </Button>
        </div>
      </section>

      {/* Current Password Dialog */}
      <Dialog
        open={currentDialog}
        onClose={closePasswordDialogs}
        fullWidth
        maxWidth="xs"
      >
        <DialogTitle>Verify Current Password</DialogTitle>

        <DialogContent>
          <p>Enter your current password to continue.</p>

          <TextField
            fullWidth
            margin="normal"
            label="Current Password"
            type={showCurrentPassword ? "text" : "password"}
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            autoComplete="current-password"
            slotProps={{
              input: {
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() =>
                        setShowCurrentPassword(!showCurrentPassword)
                      }
                      edge="end"
                    >
                      {showCurrentPassword ? (
                        <VisibilityOff />
                      ) : (
                        <Visibility />
                      )}
                    </IconButton>
                  </InputAdornment>
                ),
              },
            }}
          />
        </DialogContent>

        <DialogActions>
          <Button onClick={closePasswordDialogs} color="inherit">
            Cancel
          </Button>

          <Button
            variant="contained"
            onClick={handleCurrentPasswordContinue}
          >
            Continue
          </Button>
        </DialogActions>
      </Dialog>

      {/* New Password Dialog */}
      <Dialog
        open={newDialog}
        onClose={closePasswordDialogs}
        fullWidth
        maxWidth="xs"
      >
        <DialogTitle>Set New Password</DialogTitle>

        <DialogContent>
          <p>Choose a strong password for your account.</p>

          <TextField
            fullWidth
            margin="normal"
            label="New Password"
            type={showNewPassword ? "text" : "password"}
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            autoComplete="new-password"
            slotProps={{
              input: {
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowNewPassword(!showNewPassword)}
                      edge="end"
                    >
                      {showNewPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              },
            }}
          />

          <TextField
            fullWidth
            margin="normal"
            label="Confirm New Password"
            type={showConfirmPassword ? "text" : "password"}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            autoComplete="new-password"
            slotProps={{
              input: {
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                      edge="end"
                    >
                      {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              },
            }}
          />
        </DialogContent>

        <DialogActions>
          <Button
            color="inherit"
            onClick={() => {
              setNewDialog(false);
              setCurrentDialog(true);
            }}
            disabled={updatingPassword}
          >
            Back
          </Button>

          <Button
            variant="contained"
            onClick={handlePasswordUpdate}
            disabled={updatingPassword}
          >
            {updatingPassword ? "Updating..." : "Update Password"}
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}

export default AdminProfile;
