import { useNavigate } from 'react-router-dom';

function Dashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

const handleLogOut = ()=>{
      localStorage.clear();
      navigate('/');
};

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Dashboard</h1>
      <p>Welcome {user?.email}</p>
      <p>Role: {user?.role}</p>

      <button onClick={handleLogOut}>LogOut</button>
    </div>
  );
}

export default Dashboard;
