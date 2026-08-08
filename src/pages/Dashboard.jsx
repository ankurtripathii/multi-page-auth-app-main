import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Dashboard = () => {
  const { user } = useAuth();

  return (
    <div>
      <h1>Dashboard</h1>
      <p>Welcome, <strong>{user?.name}</strong> ({user?.email})</p>

      <h3>Quick Links</h3>
      <ul>
        <li>
          <Link to={`/profile/${user?.name}`}>View Profile</Link>
        </li>
        <li>
          <Link to="/order/ORD-12345">View Sample Order</Link>
        </li>
      </ul>
    </div>
  );
};

export default Dashboard;