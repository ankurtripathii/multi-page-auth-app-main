import { Link, useParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { userId } = useParams();
  const { user } = useAuth();

  const isOwnProfile = user?.id === userId;

  return (
    <section className="page-card">
      <h1>User Profile</h1>

      <div className="profile-card">
        <div className="avatar">
          {user?.name?.charAt(0).toUpperCase()}
        </div>

        <h2>
          {isOwnProfile
            ? user.name
            : userId}
        </h2>

        {isOwnProfile ? (
          <>
            <p>
              <strong>Email:</strong>{" "}
              {user.email}
            </p>

            <p>
              <strong>User ID:</strong>{" "}
              {user.id}
            </p>
          </>
        ) : (
          <p>
            Viewing the profile of user{" "}
            <strong>{userId}</strong>.
          </p>
        )}
      </div>

      <Link to="/dashboard">
        ← Back to Dashboard
      </Link>
    </section>
  );
}