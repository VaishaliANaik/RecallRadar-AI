import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import axios from "axios";
import {
  verifySupplierPassword,
  changeSupplierPassword,
} from "../../services/supplier";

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

import "./SupplierDashboard.css";
import "./SupplierProfile.css";

interface Supplier {
  id: number;
  name: string;
  email: string;
  phone?: string;
  address?: string;
  gst_number?: string;
  role: string;
  status: string;
}

function SupplierProfile() {
  const [profile, setProfile] = useState<Supplier | null>(null);
  const [loading, setLoading] = useState(true);

  // Password dialog states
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

        console.log(user);

        if (user.role !== "supplier") {
          toast.error("Supplier access only");
          return;
        }

        setProfile(user);
      } catch (error) {
        console.error("PROFILE ERROR:", error);

        if (axios.isAxiosError(error)) {
          toast.error(
            error.response?.data?.message || "Unable to load supplier profile",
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

  // Step 1: Move to new password popup
  const handleCurrentPasswordContinue = async () => {
    if (!currentPassword.trim()) {
      toast.error("Please enter your current password");
      return;
    }

    try {
      await verifySupplierPassword(currentPassword);

      // Only open the new password popup if verification succeeds
      setCurrentDialog(false);
      setNewDialog(true);

      toast.success("Current password verified");
    } catch (error) {
      console.error("PASSWORD VERIFICATION ERROR:", error);

      if (axios.isAxiosError(error)) {
        toast.error(
          error.response?.data?.message || "Incorrect current password",
        );
      } else {
        toast.error("Unable to verify password");
      }
    }
  };

  // Step 2: Update password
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

      const response = await changeSupplierPassword(
        currentPassword,
        newPassword,
      );

      toast.success(response.message || "Password updated successfully");

      closePasswordDialogs();

      closePasswordDialogs();
    } catch (error) {
      console.error("PASSWORD UPDATE ERROR:", error);

      if (axios.isAxiosError(error)) {
        toast.error(
          error.response?.data?.message || "Unable to update password",
        );
      } else {
        toast.error("Something went wrong");
      }
    } finally {
      setUpdatingPassword(false);
    }
  };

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
    { label: "Account Status", value: profile.status },
  ];

  return (
    <div className="supplier-profile-page">
      <header className="supplier-topbar">
        <div>
          <h1 className="supplier-page-title">My Profile</h1>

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
            <div className="supplier-profile-field" key={field.label}>
              <label>{field.label}</label>

              <p>{field.value || "Not provided"}</p>
            </div>
          ))}
        </div>

        {/* Change Password Button */}
        <div className="supplier-password-action">
          <Button
            variant="contained"
            startIcon={<LockResetIcon />}
            onClick={() => setCurrentDialog(true)}
          >
            Change Password
          </Button>
        </div>
      </section>

      {/* STEP 1: CURRENT PASSWORD */}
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
                      {showCurrentPassword ? <VisibilityOff /> : <Visibility />}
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

          <Button variant="contained" onClick={handleCurrentPasswordContinue}>
            Continue
          </Button>
        </DialogActions>
      </Dialog>

      {/* STEP 2: NEW PASSWORD */}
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

export default SupplierProfile;
