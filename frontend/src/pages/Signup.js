import React, { useEffect, useState } from "react";
import {
    CheckSquare,
    ArrowUpRight,
    ArrowLeft,
    ShieldCheck,
    Eye,
    EyeOff,
    UserRound,
    Briefcase
} from "lucide-react";

import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";
import "./Signup.css";

const Signup = () => {
    const { signup, loginDemo } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        role: "MEMBER"
    });

    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const error = params.get("error");

        if (error === "user_exists") {
            toast.error(
                "Your account already exists. Please sign in.",
                { id: "user-exists-error" }
            );

            navigate("/login", { replace: true });
        }
    }, [location.search, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (loading) return;

        setLoading(true);

        try {
            await signup(form);

            toast.success("Account created!");
            navigate("/dashboard");
        } catch (err) {
            toast.error(
                err.response?.data?.error ||
                "Signup failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    const handleOAuth = (provider) => {
        document.cookie =
            `TF_ROLE=${form.role}; path=/; SameSite=Lax`;

        document.cookie =
            "TF_AUTH_MODE=SIGNUP; path=/; SameSite=Lax";

        window.location.href =
            `${process.env.REACT_APP_API_URL || ""}/oauth2/authorization/${provider}`;
    };

    const handleDemoSignup = () => {
        loginDemo(form.role);
        toast.success("Welcome to the demo workspace!");
        navigate("/dashboard");
    };

    return (
        <main className="signup-page">

            {/* HEADER */}
            <header className="signup-header">

                <Link to="/" className="signup-brand">
                    <span className="signup-brand-icon">
                        <CheckSquare size={19} strokeWidth={2.2} />
                    </span>

                    <span>workflow</span>
                </Link>

                <Link to="/" className="signup-back">
                    <ArrowLeft size={15} />
                    Back to website
                </Link>

            </header>

            {/* MAIN */}
            <section className="signup-layout">

                {/* LEFT SECTION */}
                <div className="signup-intro">

                    <div className="signup-intro-content">

                        <span className="signup-eyebrow">
                            <span className="signup-eyebrow-dot" />
                            A BETTER WAY TO WORK
                        </span>

                        <h1>
                            Start with
                            <br />
                            a little <span>clarity.</span>
                        </h1>

                        <p className="signup-intro-description">
                            Create your workspace, bring your team
                            together and make every project count.
                            Better work begins with a better workflow.
                        </p>

                        {/* VISUAL */}
                        <div className="signup-visual">

                            <div className="signup-visual-header">
                                <span>THE WORKFLOW APPROACH</span>
                                <span>01 — 03</span>
                            </div>

                            <div className="signup-visual-content">

                                <div className="signup-visual-title">
                                    <div>
                                        <span>YOUR NEXT CHAPTER</span>
                                        <h3>Make work meaningful.</h3>
                                    </div>

                                    <div className="signup-visual-icon">
                                        <CheckSquare size={21} />
                                    </div>
                                </div>

                                <div className="signup-visual-steps">

                                    <div className="signup-visual-step">
                                        <span className="signup-step-number">
                                            01
                                        </span>

                                        <div>
                                            <strong>Create your space</strong>
                                            <small>
                                                Give your projects a home.
                                            </small>
                                        </div>
                                    </div>

                                    <div className="signup-visual-step">
                                        <span className="signup-step-number">
                                            02
                                        </span>

                                        <div>
                                            <strong>
                                                Bring people together
                                            </strong>
                                            <small>
                                                Build a connected team.
                                            </small>
                                        </div>
                                    </div>

                                    <div className="signup-visual-step">
                                        <span className="signup-step-number">
                                            03
                                        </span>

                                        <div>
                                            <strong>Move things forward</strong>
                                            <small>
                                                Turn plans into progress.
                                            </small>
                                        </div>
                                    </div>

                                </div>

                                <div className="signup-visual-footer">
                                    <span className="signup-online-dot" />
                                    A workspace built around your work.
                                </div>

                            </div>

                        </div>

                    </div>

                    <div className="signup-left-footer">
                        <span>Thoughtful work. Better together.</span>
                        <span>WORKFLOW © 2027</span>
                    </div>

                </div>

                {/* RIGHT SECTION */}
                <div className="signup-form-side">

                    <div className="signup-form-container">

                        <div className="signup-form-heading">

                            <div className="signup-mobile-icon">
                                <CheckSquare size={23} />
                            </div>

                            <span className="signup-form-label">
                                GET STARTED
                            </span>

                            <h2>Create your account.</h2>

                            <p>
                                A few details and you're ready to go.
                            </p>

                        </div>

                        {/* ROLE SELECTION */}
                        <div className="signup-role-section">

                            <label className="signup-role-label">
                                Choose your workspace role
                            </label>

                            <div className="signup-role-options">

                                <button
                                    type="button"
                                    className={`signup-role-option ${
                                        form.role === "MEMBER"
                                            ? "selected"
                                            : ""
                                    }`}
                                    onClick={() =>
                                        setForm({
                                            ...form,
                                            role: "MEMBER"
                                        })
                                    }
                                    aria-pressed={
                                        form.role === "MEMBER"
                                    }
                                >

                                    <UserRound size={19} />

                                    <span>
                                        <strong>Member</strong>
                                        <small>
                                            Join and manage tasks
                                        </small>
                                    </span>

                                    <span className="signup-role-radio" />

                                </button>

                                <button
                                    type="button"
                                    className={`signup-role-option ${
                                        form.role === "ADMIN"
                                            ? "selected"
                                            : ""
                                    }`}
                                    onClick={() =>
                                        setForm({
                                            ...form,
                                            role: "ADMIN"
                                        })
                                    }
                                    aria-pressed={
                                        form.role === "ADMIN"
                                    }
                                >

                                    <Briefcase size={19} />

                                    <span>
                                        <strong>Admin</strong>
                                        <small>
                                            Manage your workspace
                                        </small>
                                    </span>

                                    <span className="signup-role-radio" />

                                </button>

                            </div>

                        </div>

                        {/* FORM */}
                        <form
                            className="signup-form"
                            onSubmit={handleSubmit}
                        >

                            <div className="signup-field">

                                <label htmlFor="signup-name">
                                    Full name
                                </label>

                                <input
                                    id="signup-name"
                                    type="text"
                                    placeholder="Your full name"
                                    value={form.name}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            name: e.target.value
                                        })
                                    }
                                    autoComplete="name"
                                    required
                                />

                            </div>

                            <div className="signup-field">

                                <label htmlFor="signup-email">
                                    Email address
                                </label>

                                <input
                                    id="signup-email"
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

                            <div className="signup-field">

                                <label htmlFor="signup-password">
                                    Password
                                </label>

                                <div className="signup-password-wrapper">

                                    <input
                                        id="signup-password"
                                        type={
                                            showPassword
                                                ? "text"
                                                : "password"
                                        }
                                        placeholder="Create a password"
                                        value={form.password}
                                        onChange={(e) =>
                                            setForm({
                                                ...form,
                                                password: e.target.value
                                            })
                                        }
                                        autoComplete="new-password"
                                        minLength={6}
                                        required
                                    />

                                    <button
                                        type="button"
                                        className="signup-password-toggle"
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

                                <span className="signup-password-hint">
                                    Use at least 6 characters.
                                </span>

                            </div>

                            {/* SUBMIT */}
                            <button
                                type="submit"
                                className="signup-submit"
                                disabled={loading}
                            >

                                <span>
                                    {loading
                                        ? "Creating your account..."
                                        : "Create account"
                                    }
                                </span>

                                {!loading && (
                                    <ArrowUpRight size={18} />
                                )}

                            </button>

                        </form>

                        <button
                            type="button"
                            className="signup-demo-button"
                            onClick={handleDemoSignup}
                        >
                            Skip signup and explore the demo
                            <ArrowUpRight size={16} />
                        </button>

                        {/* DIVIDER */}
                        <div className="signup-divider">
                            <span />
                            <p>OR SIGN UP WITH</p>
                            <span />
                        </div>

                        {/* SOCIAL LOGIN */}
                        <div className="signup-socials">

                            <button
                                type="button"
                                className="signup-social-button"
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
                                className="signup-social-button"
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

                        {/* LOGIN LINK */}
                        <div className="signup-login">

                            Already have an account?

                            <Link to="/login">
                                Sign in
                                <ArrowUpRight size={14} />
                            </Link>

                        </div>

                        {/* SECURITY */}
                        <div className="signup-security">

                            <ShieldCheck size={16} />

                            <span>
                                Your information is protected with secure
                                authentication.
                            </span>

                        </div>

                    </div>

                </div>

            </section>

        </main>
    );
};

export default Signup;
