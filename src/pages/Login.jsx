import { useState } from "react";
import {
  useNavigate,
  useLocation,
  Link,
} from "react-router-dom";

import { useAuth } from "../context/AuthContext";

const EMAIL_REGEX =
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Login = () => {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");

  const { login } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();

  const from =
    location.state?.from?.pathname || "/dashboard";

  // -----------------------------
  // Validate single field
  // -----------------------------
  const validateField = (name, value) => {
    let error = "";

    if (name === "email") {
      if (!value.trim()) {
        error = "Email is required.";
      } else if (!EMAIL_REGEX.test(value.trim())) {
        error = "Please enter a valid email address.";
      }
    }

    if (name === "password") {
      if (!value) {
        error = "Password is required.";
      } else if (value.length < 6) {
        error =
          "Password must be at least 6 characters.";
      }
    }

    return error;
  };

  // -----------------------------
  // Validate complete form
  // -----------------------------
  const validateForm = () => {
    const newErrors = {};

    const emailError = validateField(
      "email",
      form.email
    );

    const passwordError = validateField(
      "password",
      form.password
    );

    if (emailError) {
      newErrors.email = emailError;
    }

    if (passwordError) {
      newErrors.password = passwordError;
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // -----------------------------
  // Handle input
  // -----------------------------
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    // Clear error for this field
    if (errors[name]) {
      setErrors((previous) => ({
        ...previous,
        [name]: "",
      }));
    }

    // Clear form-level error
    if (formError) {
      setFormError("");
    }
  };

  // -----------------------------
  // Validate on blur
  // -----------------------------
  const handleBlur = (e) => {
    const { name, value } = e.target;

    const error = validateField(name, value);

    setErrors((previous) => ({
      ...previous,
      [name]: error,
    }));
  };

  // -----------------------------
  // Submit
  // -----------------------------
  const handleSubmit = (e) => {
    e.preventDefault();

    setFormError("");

    // IMPORTANT:
    // Always validate when button is clicked
    const isValid = validateForm();

    if (!isValid) {
      return;
    }

    const result = login(
      form.email.trim().toLowerCase(),
      form.password
    );

    if (!result.success) {
      setFormError(
        result.message || "Invalid credentials."
      );
      return;
    }

    navigate(from, {
      replace: true,
    });
  };

  return (
    <div className="auth-page">
      <div className="auth-form">
        <h1>Login</h1>

        <p className="auth-subtitle">
          Welcome back! Please enter your details.
        </p>

        {/* Form-level error */}
        {formError && (
          <div
            className="form-error"
            role="alert"
          >
            {formError}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          noValidate
        >
          {/* EMAIL */}
          <div className="form-field">
            <label htmlFor="login-email">
              Email address
            </label>

            <input
              id="login-email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="you@example.com"
              autoComplete="email"
              aria-invalid={
                errors.email ? "true" : "false"
              }
              className={
                errors.email
                  ? "input-error"
                  : ""
              }
            />

            {errors.email && (
              <p className="field-error">
                {errors.email}
              </p>
            )}
          </div>

          {/* PASSWORD */}
          <div className="form-field">
            <label htmlFor="login-password">
              Password
            </label>

            <input
              id="login-password"
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Enter your password"
              autoComplete="current-password"
              aria-invalid={
                errors.password
                  ? "true"
                  : "false"
              }
              className={
                errors.password
                  ? "input-error"
                  : ""
              }
            />

            {errors.password && (
              <p className="field-error">
                {errors.password}
              </p>
            )}
          </div>

          {/* BUTTON IS NOW CLICKABLE */}
          <button
            type="submit"
            className="submit-button"
          >
            Login
          </button>
        </form>

        <p className="auth-footer">
          Don't have an account?{" "}
          <Link to="/signup">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;