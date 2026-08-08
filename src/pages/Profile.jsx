import { useParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Profile = () => {
  const { userId } = useParams();
  const { user } = useAuth();

  return (
    <div>
      <h1>User Profile</h1>
      <p>
        Viewing profile for: <strong>{userId}</strong>
      </p>
      {user && user.name === userId && (
        <p>This is your own profile. Email: {user.email}</p>
      )}
    </div>
  );
};

export default Profile;