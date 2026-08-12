import { useState } from "react";
import {
  useNavigate,
  Link,
} from "react-router-dom";

import { useAuth } from "../context/AuthContext";

const EMAIL_REGEX =
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Signup = () => {
  const [form, setForm] = useState({
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");

  const { signup } = useAuth();
  const navigate = useNavigate();

  // --------------------------------
  // Validate individual field
  // --------------------------------
  const validateField = (name, value) => {
    if (name === "email") {
      if (!value.trim()) {
        return "Email is required.";
      }

      if (!EMAIL_REGEX.test(value.trim())) {
        return "Please enter a valid email address.";
      }
    }

    if (name === "password") {
      if (!value) {
        return "Password is required.";
      }

      if (value.length < 6) {
        return "Password must be at least 6 characters.";
      }
    }

    if (name === "confirmPassword") {
      if (!value) {
        return "Please confirm your password.";
      }

      if (value !== form.password) {
        return "Passwords do not match.";
      }
    }

    return "";
  };

  // --------------------------------
  // Validate entire form
  // --------------------------------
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

    const confirmPasswordError = validateField(
      "confirmPassword",
      form.confirmPassword
    );

    if (emailError) {
      newErrors.email = emailError;
    }

    if (passwordError) {
      newErrors.password = passwordError;
    }

    if (confirmPasswordError) {
      newErrors.confirmPassword =
        confirmPasswordError;
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // --------------------------------
  // Handle input
  // --------------------------------
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    // Clear current field error
    if (errors[name]) {
      setErrors((previous) => ({
        ...previous,
        [name]: "",
      }));
    }

    // Clear form error
    setFormError("");
  };

  // --------------------------------
  // Validate when leaving field
  // --------------------------------
  const handleBlur = (e) => {
    const { name, value } = e.target;

    const error = validateField(name, value);

    setErrors((previous) => ({
      ...previous,
      [name]: error,
    }));
  };

  // --------------------------------
  // Submit
  // --------------------------------
  const handleSubmit = (e) => {
    e.preventDefault();

    setFormError("");

    // IMPORTANT:
    // Validate when user clicks button
    const isValid = validateForm();

    if (!isValid) {
      return;
    }

    const result = signup(
      form.email.trim().toLowerCase(),
      form.password
    );

    if (!result.success) {
      setFormError(
        result.message ||
        "Unable to create account."
      );

      return;
    }

    navigate("/dashboard", {
      replace: true,
    });
  };

  return (
    <div className="auth-page">
      <div className="auth-form">

        <h1>Create Account</h1>

        <p className="auth-subtitle">
          Create your account to get started.
        </p>

        {/* FORM ERROR */}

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

            <label htmlFor="signup-email">
              Email address
            </label>

            <input
              id="signup-email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="you@example.com"
              autoComplete="email"
              aria-invalid={
                errors.email
                  ? "true"
                  : "false"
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

            <label htmlFor="signup-password">
              Password
            </label>

            <input
              id="signup-password"
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Minimum 6 characters"
              autoComplete="new-password"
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

          {/* CONFIRM PASSWORD */}

          <div className="form-field">

            <label htmlFor="confirm-password">
              Confirm password
            </label>

            <input
              id="confirm-password"
              name="confirmPassword"
              type="password"
              value={form.confirmPassword}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Re-enter your password"
              autoComplete="new-password"
              aria-invalid={
                errors.confirmPassword
                  ? "true"
                  : "false"
              }
              className={
                errors.confirmPassword
                  ? "input-error"
                  : ""
              }
            />

            {errors.confirmPassword && (
              <p className="field-error">
                {errors.confirmPassword}
              </p>
            )}

            {!errors.confirmPassword &&
              form.confirmPassword &&
              form.password ===
              form.confirmPassword && (
                <p className="success-message">
                  ✓ Passwords match
                </p>
              )}

          </div>

          {/* SUBMIT */}

          <button
            type="submit"
            className="submit-button"
          >
            Create Account
          </button>

        </form>

        <p className="auth-footer">
          Already have an account?{" "}
          <Link to="/login">
            Login
          </Link>
        </p>

      </div>
    </div>
  );
};

export default Signup;