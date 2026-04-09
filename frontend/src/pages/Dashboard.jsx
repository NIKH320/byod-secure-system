function Dashboard() {
  const user = JSON.parse(localStorage.getItem('user'));

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Dashboard</h1>
      <p>Welcome {user?.email}</p>
      <p>Role: {user?.role}</p>
    </div>
  );
}

export default Dashboard;
