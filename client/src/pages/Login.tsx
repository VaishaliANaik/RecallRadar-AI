// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { useForm } from "react-hook-form";
// import { z } from "zod";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { loginAdmin, getCurrentAdmin } from "../services/authService";
// import { toast } from "react-toastify";
// import axios from "axios";

// const loginSchema = z.object({
//     email: z.string().email("Enter a valid email"),
//     password: z.string().min(1, "Password is required")
// });

// // Automatically generate TypeScript type
// type LoginFormData = z.infer<typeof loginSchema>;

// function Login() {
//     const navigate = useNavigate();
//     const [loading, setLoading] = useState(false);

//     const {
//         register,
//         handleSubmit,
//         formState: { errors }
//     } = useForm<LoginFormData>({
//         resolver: zodResolver(loginSchema)
//     });

//     const onSubmit = async (data: LoginFormData) => {
//         try {
//             setLoading(true);

//             await loginAdmin(data);

//             const response = await getCurrentAdmin();

//             if (response.data.success) {
//                 toast.success("Login successful!");

//                 navigate("/dashboard", {
//                     replace: true
//                 });
//             } else {
//                 toast.error("Unable to verify login");
//             }

//         } catch (error: unknown) {

//             if (axios.isAxiosError(error)) {
//                 toast.error(
//                     error.response?.data?.message ||
//                     "Invalid email or password"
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
//             <div className="login-box">

//                 <h1>RecallRadar AI</h1>
//                 <h2>Admin Login</h2>

//                 <form onSubmit={handleSubmit(onSubmit)}>

//                     <label>Email</label>
//                     <input
//                         type="email"
//                         placeholder="Enter your email"
//                         {...register("email")}
//                     />

//                     <p className="error">
//                         {errors.email?.message}
//                     </p>

//                     <label>Password</label>
//                     <input
//                         type="password"
//                         placeholder="Enter your password"
//                         {...register("password")}
//                     />

//                     <p className="error">
//                         {errors.password?.message}
//                     </p>

//                     <button type="submit" disabled={loading}>
//                         {loading ? "Logging in..." : "Login"}
//                     </button>

//                 </form>
//             </div>
//         </div>
//     );
// }

// export default Login;

// import { useState } from "react";
// import { useNavigate, Link } from "react-router-dom";
// import { useForm } from "react-hook-form";
// import { z } from "zod";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { loginAdmin, getCurrentAdmin } from "../services/authService";
// import { toast } from "react-toastify";
// import axios from "axios";

// const loginSchema = z.object({
//     email: z.string().email("Enter a valid email"),
//     password: z.string().min(1, "Password is required")
// });

// // Automatically generate TypeScript type
// type LoginFormData = z.infer<typeof loginSchema>;

// function Login() {
//     const navigate = useNavigate();
//     const [loading, setLoading] = useState(false);

//     const {
//         register,
//         handleSubmit,
//         formState: { errors }
//     } = useForm<LoginFormData>({
//         resolver: zodResolver(loginSchema)
//     });

//     const onSubmit = async (data: LoginFormData) => {
//         try {
//             setLoading(true);

//             await loginAdmin(data);

//             const response = await getCurrentAdmin();

//             if (response.data.success && ["admin", "super_admin"].includes(response.data.user?.role)) {
//                 toast.success("Login successful!");

//                 navigate("/dashboard", {
//                     replace: true
//                 });
//             } else {
//                 toast.error("Unable to verify login");
//             }

//         } catch (error: unknown) {

//             if (axios.isAxiosError(error)) {
//                 toast.error(
//                     error.response?.data?.message ||
//                     "Invalid email or password"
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
//             <div className="login-box">

//                 <h1>RecallRadar AI</h1>
//                 <h2>Admin Login</h2>

//                 <form onSubmit={handleSubmit(onSubmit)}>

//                     <label>Email</label>
//                     <input
//                         type="email"
//                         placeholder="Enter your email"
//                         {...register("email")}
//                     />

//                     <p className="error">
//                         {errors.email?.message}
//                     </p>

//                     <label>Password</label>
//                     <input
//                         type="password"
//                         placeholder="Enter your password"
//                         {...register("password")}
//                     />

//                     <p className="error">
//                         {errors.password?.message}
//                     </p>

//                     <button type="submit" disabled={loading}>
//                         {loading ? "Logging in..." : "Login"}
//                     </button>

//                 </form>
//                 <p className="signup-footer">New administrator? <Link to="/signup">Sign up with invitation</Link></p>
//                 <p className="signup-footer"><Link to="/">Back to home</Link></p>
//             </div>
//         </div>
//     );
// }

// export default Login;


import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
    loginAdmin,
    getCurrentAdmin
} from "../services/authService";
import { toast } from "react-toastify";
import axios from "axios";

const loginSchema = z.object({
    email: z.string().email("Enter a valid email"),
    password: z.string().min(1, "Password is required")
});

type LoginFormData = z.infer<typeof loginSchema>;

function Login() {

    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm<LoginFormData>({
        resolver: zodResolver(loginSchema)
    });

    const onSubmit = async (data: LoginFormData) => {

        try {

            setLoading(true);

            await loginAdmin(data);

            const response = await getCurrentAdmin();
            const loggedInUser = response.data.user;

            if (
                response.data.success &&
                loggedInUser?.accountType === "admin" &&
                ["admin", "super_admin"].includes(loggedInUser?.role)
            ) {

                toast.success("Login successful!");

                navigate("/dashboard", {
                    replace: true
                });

            } else {

                toast.error("This account is not an administrator");

            }

        } catch (error: unknown) {

            if (axios.isAxiosError(error)) {

                toast.error(
                    error.response?.data?.message ||
                    "Invalid email or password"
                );

            } else {

                toast.error("Something went wrong");

            }

        } finally {

            setLoading(false);

        }

    };

    return (
        <div className="login-container">

            <div className="login-box">

                <h1>RecallRadar AI</h1>

                <h2>Admin Login</h2>

                <form onSubmit={handleSubmit(onSubmit)}>

                    <label>Email</label>

                    <input
                        type="email"
                        placeholder="Enter your email"
                        {...register("email")}
                    />

                    <p className="error">
                        {errors.email?.message}
                    </p>

                    <label>Password</label>

                    <input
                        type="password"
                        placeholder="Enter your password"
                        {...register("password")}
                    />

                    <p className="error">
                        {errors.password?.message}
                    </p>

                    <button type="submit" disabled={loading}>
                        {loading ? "Logging in..." : "Login"}
                    </button>

                </form>

                <p className="signup-footer">
                    New administrator?
                    {" "}
                    <Link to="/signup">Sign Up</Link>
                </p>

                <p className="signup-footer">
                    <Link to="/">Back to Home</Link>
                </p>

            </div>

        </div>
    );
}

export default Login;
