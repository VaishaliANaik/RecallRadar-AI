
// import { useState } from "react";
// import { useNavigate, Link } from "react-router-dom";
// import { useForm } from "react-hook-form";
// import { z } from "zod";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { registerUser } from "../services/authService";
// import { toast } from "react-toastify";
// import axios from "axios";

// const signupSchema = z.object({
//     name: z.string().min(3, "Name must contain at least 3 characters"),
//     email: z.string().email("Enter a valid email address"),
//     password: z.string()
//         .min(8, "Password must contain at least 8 characters")
//         .regex(/[A-Z]/, "Include at least one uppercase letter")
//         .regex(/[0-9]/, "Include at least one number"),
//     confirmPassword: z.string()
// }).refine(
//     (data) => data.password === data.confirmPassword,
//     {
//         message: "Passwords do not match",
//         path: ["confirmPassword"]
//     }
// );

// function Signup() {
//     const navigate = useNavigate();

//     const [loading, setLoading] = useState(false);
//     const [showPassword, setShowPassword] = useState(false);
//     const [showConfirmPassword, setShowConfirmPassword] = useState(false);

//     const {
//         register,
//         handleSubmit,
//         formState: { errors }
//     } = useForm({
//         resolver: zodResolver(signupSchema)
//     });

//     const onSubmit = async (data) => {
//         try {
//             setLoading(true);

//             const { confirmPassword, ...signupData } = data;

//             const response = await registerUser(signupData);

//             toast.success(
//                 response.data.message || "Registration successful!"
//             );

//             navigate("/login");

//         } catch (error) {
//             if (axios.isAxiosError(error)) {
//                 toast.error(
//                     error.response?.data?.message ||
//                     error.response?.data?.Message ||
//                     "Unable to create account"
//                 );
//             } else {
//                 toast.error("Something went wrong");
//             }
//         } finally {
//             setLoading(false);
//         }
//     };

//     return (
//         <div className="login-container">

//             <div className="login-box signup-box">

//                 <h1>RecallRadar AI</h1>
//                 <h2>Create Account</h2>

//                 <p className="signup-description">
//                     Join RecallRadar AI today
//                 </p>

//                 <form onSubmit={handleSubmit(onSubmit)}>

//                     <label>Full Name</label>
//                     <input
//                         type="text"
//                         placeholder="Enter your full name"
//                         {...register("name")}
//                     />
//                     <p className="error">
//                         {errors.name?.message}
//                     </p>

//                     <label>Email Address</label>
//                     <input
//                         type="email"
//                         placeholder="Enter your email"
//                         {...register("email")}
//                     />
//                     <p className="error">
//                         {errors.email?.message}
//                     </p>

//                     <label>Password</label>

//                     <div className="password-wrapper">
//                         <input
//                             type={showPassword ? "text" : "password"}
//                             placeholder="Create a password"
//                             {...register("password")}
//                         />

//                         <button
//                             type="button"
//                             className="toggle-password"
//                             onClick={() =>
//                                 setShowPassword(!showPassword)
//                             }
//                         >
//                             {showPassword ? "Hide" : "Show"}
//                         </button>
//                     </div>

//                     <p className="error">
//                         {errors.password?.message}
//                     </p>

//                     <label>Confirm Password</label>

//                     <div className="password-wrapper">
//                         <input
//                             type={showConfirmPassword ? "text" : "password"}
//                             placeholder="Confirm your password"
//                             {...register("confirmPassword")}
//                         />

//                         <button
//                             type="button"
//                             className="toggle-password"
//                             onClick={() =>
//                                 setShowConfirmPassword(!showConfirmPassword)
//                             }
//                         >
//                             {showConfirmPassword ? "Hide" : "Show"}
//                         </button>
//                     </div>

//                     <p className="error">
//                         {errors.confirmPassword?.message}
//                     </p>

//                     <button type="submit" disabled={loading}>
//                         {loading ? "Creating Account..." : "Sign Up"}
//                     </button>

//                 </form>

//                 <p className="signup-footer">
//                     Already have an account?
//                     {" "}
//                     <Link to="/login">Login</Link>
//                 </p>

//             </div>
//         </div>
//     );
// }

// export default Signup;


// import { useState } from "react";
// import { useNavigate, Link } from "react-router-dom";
// import { useForm } from "react-hook-form";
// import { z } from "zod";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { registerAdmin } from "../services/authService";
// import { toast } from "react-toastify";
// import axios from "axios";

// const signupSchema = z.object({
//     name: z.string().min(3, "Name must contain at least 3 characters"),
//     email: z.string().email("Enter a valid email address"),
//     password: z.string()
//         .min(8, "Password must contain at least 8 characters")
//         .regex(/[A-Z]/, "Include at least one uppercase letter")
//         .regex(/[0-9]/, "Include at least one number"),
//     invitationKey: z.string().min(1, "Invitation key is required"),
//     confirmPassword: z.string()
// }).refine(
//     (data) => data.password === data.confirmPassword,
//     {
//         message: "Passwords do not match",
//         path: ["confirmPassword"]
//     }
// );

// function Signup() {
//     const navigate = useNavigate();

//     const [loading, setLoading] = useState(false);
//     const [showPassword, setShowPassword] = useState(false);
//     const [showConfirmPassword, setShowConfirmPassword] = useState(false);

//     const {
//         register,
//         handleSubmit,
//         formState: { errors }
//     } = useForm({
//         resolver: zodResolver(signupSchema)
//     });

//     const onSubmit = async (data) => {
//         try {
//             setLoading(true);

//             const { confirmPassword, ...signupData } = data;

//             const response = await registerAdmin(signupData);

//             toast.success(
//                 response.data.message || "Registration successful!"
//             );

//             navigate("/login");

//         } catch (error) {
//             if (axios.isAxiosError(error)) {
//                 toast.error(
//                     error.response?.data?.message ||
//                     error.response?.data?.Message ||
//                     "Unable to create account"
//                 );
//             } else {
//                 toast.error("Something went wrong");
//             }
//         } finally {
//             setLoading(false);
//         }
//     };

//     return (
//         <div className="login-container">

//             <div className="login-box signup-box">

//                 <h1>RecallRadar AI</h1>
//                 <h2>Create Account</h2>

//                 <p className="signup-description">
//                     Create your authorized Admin account
//                 </p>

//                 <form onSubmit={handleSubmit(onSubmit)}>
//                     <label>Admin Invitation Key</label>
//                     <input type="password" autoComplete="off" placeholder="Enter invitation key" {...register("invitationKey")} />
//                     <p className="error">{errors.invitationKey?.message}</p>

//                     <label>Full Name</label>
//                     <input
//                         type="text"
//                         placeholder="Enter your full name"
//                         {...register("name")}
//                     />
//                     <p className="error">
//                         {errors.name?.message}
//                     </p>

//                     <label>Email Address</label>
//                     <input
//                         type="email"
//                         placeholder="Enter your email"
//                         {...register("email")}
//                     />
//                     <p className="error">
//                         {errors.email?.message}
//                     </p>

//                     <label>Password</label>

//                     <div className="password-wrapper">
//                         <input
//                             type={showPassword ? "text" : "password"}
//                             placeholder="Create a password"
//                             {...register("password")}
//                         />

//                         <button
//                             type="button"
//                             className="toggle-password"
//                             onClick={() =>
//                                 setShowPassword(!showPassword)
//                             }
//                         >
//                             {showPassword ? "Hide" : "Show"}
//                         </button>
//                     </div>

//                     <p className="error">
//                         {errors.password?.message}
//                     </p>

//                     <label>Confirm Password</label>

//                     <div className="password-wrapper">
//                         <input
//                             type={showConfirmPassword ? "text" : "password"}
//                             placeholder="Confirm your password"
//                             {...register("confirmPassword")}
//                         />

//                         <button
//                             type="button"
//                             className="toggle-password"
//                             onClick={() =>
//                                 setShowConfirmPassword(!showConfirmPassword)
//                             }
//                         >
//                             {showConfirmPassword ? "Hide" : "Show"}
//                         </button>
//                     </div>

//                     <p className="error">
//                         {errors.confirmPassword?.message}
//                     </p>

//                     <button type="submit" disabled={loading}>
//                         {loading ? "Creating Account..." : "Sign Up"}
//                     </button>

//                 </form>

//                 <p className="signup-footer">
//                     Already have an account?
//                     {" "}
//                     <Link to="/login">Login</Link>
//                 </p>

//             </div>
//         </div>
//     );
// }

// export default Signup;


import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerAdmin } from "../services/authService";
import { toast } from "react-toastify";
import axios from "axios";

const schema = z.object({

    name: z.string()
        .trim()
        .min(3, "Enter at least 3 characters"),

    email: z.email("Enter a valid email"),

    password: z.string()
        .min(8, "At least 8 characters")
        .regex(/[A-Z]/, "Include an uppercase letter")
        .regex(/[0-9]/, "Include a number"),

    confirmPassword: z.string(),

    invitationKey: z.string()
        .min(1, "Invitation key is required")

}).refine(
    data => data.password === data.confirmPassword,
    {
        path: ["confirmPassword"],
        message: "Passwords do not match"
    }
);

export default function Signup() {

    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);
    const [show, setShow] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm({
        resolver: zodResolver(schema)
    });

    const submit = async (data) => {

        setLoading(true);

        try {

            const {
                confirmPassword,
                ...payload
            } = data;

            const response = await registerAdmin(payload);

            toast.success(
                response.data.message || "Admin account created"
            );

            navigate("/login");

        } catch (error) {

            toast.error(
                axios.isAxiosError(error)
                    ? error.response?.data?.message || "Signup failed"
                    : "Signup failed"
            );

        } finally {

            setLoading(false);

        }

    };

    return (

        <div className="login-container">

            <div className="login-box signup-box">

                <h1>RecallRadar AI</h1>

                <h2>Admin Sign Up</h2>

                <p className="signup-description">
                    Invitation required to create an administrator account
                </p>

                <form onSubmit={handleSubmit(submit)} noValidate>

                    <label htmlFor="admin-name">
                        Full Name
                    </label>

                    <input
                        id="admin-name"
                        autoComplete="name"
                        placeholder="Full name"
                        {...register("name")}
                    />

                    <p className="error">
                        {errors.name?.message}
                    </p>

                    <label htmlFor="admin-email">
                        Email
                    </label>

                    <input
                        id="admin-email"
                        type="email"
                        autoComplete="email"
                        placeholder="Email address"
                        {...register("email")}
                    />

                    <p className="error">
                        {errors.email?.message}
                    </p>

                    <label htmlFor="admin-password">
                        Password
                    </label>

                    <input
                        id="admin-password"
                        type={show ? "text" : "password"}
                        autoComplete="new-password"
                        placeholder="Create password"
                        {...register("password")}
                    />

                    <p className="error">
                        {errors.password?.message}
                    </p>

                    <label htmlFor="admin-confirm">
                        Confirm Password
                    </label>

                    <input
                        id="admin-confirm"
                        type={show ? "text" : "password"}
                        autoComplete="new-password"
                        placeholder="Confirm password"
                        {...register("confirmPassword")}
                    />

                    <p className="error">
                        {errors.confirmPassword?.message}
                    </p>

                    <label className="admin-show">
                        <input
                            type="checkbox"
                            checked={show}
                            onChange={e => setShow(e.target.checked)}
                        />
                        Show passwords
                    </label>

                    <label htmlFor="admin-invite">
                        Admin Invitation Key
                    </label>

                    <input
                        id="admin-invite"
                        type="password"
                        autoComplete="off"
                        placeholder="Enter your invitation key"
                        {...register("invitationKey")}
                    />

                    <p className="error">
                        {errors.invitationKey?.message}
                    </p>

                    <button type="submit" disabled={loading}>
                        {loading
                            ? "Creating account..."
                            : "Create Admin Account"}
                    </button>

                </form>

                <p className="signup-footer">
                    Already have an account?
                    {" "}
                    <Link to="/login">Login</Link>
                </p>

                <p className="signup-footer">
                    <Link to="/">← Back to home</Link>
                </p>

            </div>

        </div>
    );
}
