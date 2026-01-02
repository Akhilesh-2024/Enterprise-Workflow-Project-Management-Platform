
import React, { useEffect, useState } from "react";
import {
    CheckSquare,
    ArrowUpRight,
    ShieldCheck,
    Eye,
    EyeOff,
    ArrowLeft
} from "lucide-react";

import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";
import "./Login.css";

const Login = () => {
    const { login, loginDemo } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const [form, setForm] = useState({
        email: "",
        password: ""
    });

    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const error = params.get("error");

        if (error === "user_exists") {
            toast.error(
                "Your account was not found. Please sign up.",
                { id: "user-not-registered-error" }
            );

            navigate("/signup", { replace: true });
        }
    }, [location.search, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (loading) return;

        setLoading(true);

        try {
            await login(form);
            toast.success("Welcome back!");
            navigate("/dashboard");
        } catch (err) {
            toast.error(
                err.response?.data?.error || "Login failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    const handleOAuth = (provider) => {
        document.cookie = "TF_AUTH_MODE=LOGIN; path=/; SameSite=Lax";

        window.location.href =
            `${process.env.REACT_APP_API_URL || ""}/oauth2/authorization/${provider}`;
    };

    const handleDemoLogin = () => {
        loginDemo();
        toast.success("Welcome to the demo workspace!");
        navigate("/dashboard");
    };

    return (
        <main className="login-page">

            {/* HEADER */}
            <header className="login-header">

                <Link to="/" className="login-brand">
                    <span className="login-brand-icon">
                        <CheckSquare size={19} strokeWidth={2.2} />
                    </span>

                    <span>workflow</span>
                </Link>

                <Link to="/" className="login-back">
                    <ArrowLeft size={15} />
                    Back to website
                </Link>

            </header>


            {/* MAIN CONTENT */}
            <section className="login-layout">

                {/* LEFT SIDE */}
                <div className="login-intro">

                    <div className="login-intro-content">

                        <span className="login-eyebrow">
                            <span className="login-eyebrow-dot" />
                            YOUR WORKSPACE AWAITS
                        </span>

                        <h1>
                            Good to have
                            <br />
                            you <span>back.</span>
                        </h1>

                        <p className="login-intro-description">
                            Your projects, your people, your progress.
                            Pick up right where great work happens.
                        </p>

                        <div className="login-decoration">

                            <div className="login-decoration-top">
                                <span>WORKSPACE OVERVIEW</span>
                                <span>01 / 03</span>
                            </div>

                            <div className="login-decoration-content">

                                <div className="login-decoration-heading">
                                    <div>
                                        <span>YOUR WORK, ORGANIZED.</span>
                                        <h3>Everything in motion.</h3>
                                    </div>

                                    <div className="login-decoration-icon">
                                        <CheckSquare size={21} />
                                    </div>
                                </div>

                                <div className="login-decoration-stats">

                                    <div>
                                        <span>Projects</span>
                                        <strong>12</strong>
                                    </div>

                                    <div>
                                        <span>Tasks</span>
                                        <strong>34</strong>
                                    </div>

                                    <div>
                                        <span>Progress</span>
                                        <strong>78%</strong>
                                    </div>

                                </div>

                                <div className="login-decoration-progress">
                                    <div>
                                        <span>Website redesign</span>
                                        <span>78%</span>
                                    </div>

                                    <div className="login-progress-track">
                                        <span />
                                    </div>
                                </div>

                                <div className="login-decoration-footer">
                                    <span className="login-online-dot" />
                                    Stay focused. Keep moving.
                                </div>

                            </div>

                        </div>

                    </div>

                    <div className="login-left-footer">
                        <span>Thoughtful work. Better together.</span>
                        <span>WORKFLOW © 2027</span>
                    </div>

                </div>


                {/* RIGHT SIDE */}
                <div className="login-form-side">

                    <div className="login-form-container">

                        <div className="login-form-heading">

                            <div className="login-mobile-icon">
                                <CheckSquare size={23} />
                            </div>

                            <span className="login-form-label">
                                ACCOUNT ACCESS
                            </span>

                            <h2>Welcome back.</h2>

                            <p>
                                Sign in to continue to your workspace.
                            </p>

                        </div>


                        {/* LOGIN FORM */}
                        <form
                            className="login-form"
                            onSubmit={handleSubmit}
                        >

                            <div className="login-field">

                                <label htmlFor="email">
                                    Email address
                                </label>

                                <input
                                    id="email"
                                    type="email"
                                    placeholder="you@example.com"
                                    value={form.email}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            email: e.target.value
                                        })
                                    }
                                    autoComplete="email"
                                    required
                                />

                            </div>


                            <div className="login-field">

                                <div className="login-password-label">
                                    <label htmlFor="password">
                                        Password
                                    </label>
                                </div>

                                <div className="login-password-wrapper">

                                    <input
                                        id="password"
                                        type={showPassword ? "text" : "password"}
                                        placeholder="Enter your password"
                                        value={form.password}
                                        onChange={(e) =>
                                            setForm({
                                                ...form,
                                                password: e.target.value
                                            })
                                        }
                                        autoComplete="current-password"
                                        required
                                    />

                                    <button
                                        type="button"
                                        className="login-password-toggle"
                                        onClick={() =>
                                            setShowPassword(!showPassword)
                                        }
                                        aria-label={
                                            showPassword
                                                ? "Hide password"
                                                : "Show password"
                                        }
                                    >
                                        {showPassword
                                            ? <EyeOff size={17} />
                                            : <Eye size={17} />
                                        }
                                    </button>

                                </div>

                            </div>


                            <button
                                type="submit"
                                className="login-submit"
                                disabled={loading}
                            >

                                <span>
                                    {loading
                                        ? "Signing you in..."
                                        : "Sign in to your account"
                                    }
                                </span>

                                {!loading && (
                                    <ArrowUpRight size={18} />
                                )}

                            </button>

                        </form>

                        <button
                            type="button"
                            className="login-demo-button"
                            onClick={handleDemoLogin}
                        >
                            Explore the demo workspace
                            <ArrowUpRight size={16} />
                        </button>


                        {/* DIVIDER */}
                        <div className="login-divider">
                            <span />
                            <p>OR CONTINUE WITH</p>
                            <span />
                        </div>


                        {/* SOCIAL AUTH */}
                        <div className="login-socials">

                            <button
                                type="button"
                                className="login-social-button"
                                onClick={() => handleOAuth("google")}
                            >

                                <img
                                    src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
                                    alt=""
                                />

                                Google

                            </button>


                            <button
                                type="button"
                                className="login-social-button"
                                onClick={() => handleOAuth("github")}
                            >

                                <svg
                                    width="19"
                                    height="19"
                                    viewBox="0 0 24 24"
                                    fill="currentColor"
                                    aria-hidden="true"
                                >
                                    <path d="M12 .5C5.73.5.75 5.48.75 11.75c0 5.02 3.26 9.27 7.79 10.78.57.1.78-.25.78-.55v-2.15c-3.17.69-3.84-1.35-3.84-1.35-.52-1.3-1.26-1.65-1.26-1.65-1.03-.7.08-.69.08-.69 1.14.08 1.74 1.17 1.74 1.17 1.01 1.73 2.65 1.23 3.3.94.1-.73.4-1.23.72-1.51-2.53-.29-5.19-1.27-5.19-5.64 0-1.24.44-2.25 1.16-3.04-.12-.28-.5-1.44.11-3 0 0 .95-.3 3.12 1.16a10.8 10.8 0 0 1 5.68 0c2.17-1.46 3.12-1.16 3.12-1.16.61 1.56.23 2.72.11 3 .72.79 1.16 1.8 1.16 3.04 0 4.38-2.67 5.35-5.21 5.63.41.35.77 1.03.77 2.08v3.09c0 .3.2.66.79.55 4.52-1.51 7.78-5.76 7.78-10.78C23.25 5.48 18.27.5 12 .5z" />
                                </svg>

                                GitHub

                            </button>

                        </div>


                        {/* SIGNUP */}
                        <div className="login-signup">
                            New to WorkFlow?

                            <Link to="/signup">
                                Create an account
                                <ArrowUpRight size={14} />
                            </Link>
                        </div>


                        {/* SECURITY */}
                        <div className="login-security">
                            <ShieldCheck size={16} />

                            <span>
                                Your workspace is protected with secure authentication.
                            </span>
                        </div>

                    </div>

                </div>

            </section>

        </main>
    );
};

export default Login;