import { supabase } from "../../supabaseClient";

const Dashboard = ({ user }) => {
  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  if (!user) return null;

  return (
    <div style={{ padding: "20px" }}>
      <h1>ផ្ទាំងគ្រប់គ្រង (Dashboard)</h1>
      {/* Get User Metadata */}
      <div style={styles.card}>
        <img
          src={user.user_metadata.avatar_url}
          alt="profile"
          style={{ borderRadius: "50%" }}
        />
        <h3>ឈ្មោះ: {user.user_metadata.full_name}</h3>
        <p>Email: {user.email}</p>
        <button onClick={handleLogout} style={styles.logoutBtn}>
          ចាកចេញ (Logout)
        </button>
      </div>
    </div>
  );
};

const styles = {
  card: {
    border: "1px solid #ddd",
    padding: "20px",
    borderRadius: "10px",
    width: "300px",
  },
  logoutBtn: {
    backgroundColor: "#ff4b2b",
    color: "white",
    border: "none",
    padding: "10px",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default Dashboard;
