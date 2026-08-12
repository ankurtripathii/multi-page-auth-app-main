import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <section className="dashboard">
      <div className="dashboard-header">
        <div>
          <h1>Dashboard</h1>

          <p>
            Welcome back,{" "}
            <strong>{user?.name}</strong>
          </p>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-card">
          <h2>Account</h2>

          <p>
            <strong>Name:</strong>{" "}
            {user?.name}
          </p>

          <p>
            <strong>Email:</strong>{" "}
            {user?.email}
          </p>

          <Link to={`/profile/${user?.id}`}>
            View Profile
          </Link>
        </div>

        <div className="dashboard-card">
          <h2>Orders</h2>

          <p>
            View your latest order details.
          </p>

          <Link to="/order/ORD-12345">
            View Order
          </Link>
        </div>
      </div>
    </section>
  );
}