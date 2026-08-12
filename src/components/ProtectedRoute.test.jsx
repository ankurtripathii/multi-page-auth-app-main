import {
  render,
  screen,
} from "@testing-library/react";

import {
  MemoryRouter,
  Routes,
  Route,
} from "react-router-dom";

import ProtectedRoute from "./ProtectedRoute";
import { AuthProvider } from "../context/AuthContext";

function renderProtectedRoute() {
  return render(
    <AuthProvider>
      <MemoryRouter initialEntries={["/dashboard"]}>
        <Routes>
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <h1>Dashboard</h1>
              </ProtectedRoute>
            }
          />

          <Route
            path="/login"
            element={
              <h1>Login Page</h1>
            }
          />
        </Routes>
      </MemoryRouter>
    </AuthProvider>
  );
}

describe("ProtectedRoute", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test("redirects unauthenticated users", async () => {
    renderProtectedRoute();

    expect(
      await screen.findByText("Login Page")
    ).toBeInTheDocument();
  });

  test("allows authenticated users", async () => {
    localStorage.setItem(
      "authUser",
      JSON.stringify({
        id: "john",
        name: "john",
        email: "john@example.com",
      })
    );

    renderProtectedRoute();

    expect(
      await screen.findByText("Dashboard")
    ).toBeInTheDocument();
  });
});