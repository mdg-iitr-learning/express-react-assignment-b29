import { useEffect, useState } from 'react';
import api from '../services/api';

function Profile() {
  const [profile, setProfile] = useState(null);

  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await api.get('/auth/profile', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setProfile(response.data);
    } catch (error) {
      console.error(error);
      alert('Failed to fetch profile');
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  if (!profile) {
    return <div>Loading...</div>;
  }

  return (
    <div className="page-container">
      <div className="card">
        <h1>Profile Page</h1>

        <div className="profile-stats">
          <div className="stat-card">
            <h4>Username:</h4>
            <p>{profile.username}</p>
          </div>
          <div className="stat-card">
            <h4>Email:</h4>
            <p>{profile.email}</p>
          </div>
          <div className="stat-card">
            <h4>Total Score:</h4>
            <p>{profile.score}</p>
          </div>
        </div>

        <h3>Solved Puzzles:</h3>

        <table className="leaderboard-table">
          <thead>
            <tr>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            {profile.solvedPuzzles.length === 0 ? (
              <tr>
                <td className="info-text">No solved puzzles yet.</td>
              </tr>
            ) : (
              profile.solvedPuzzles.map((puzzle) => (
                <tr key={puzzle.id}>
                  <td>{puzzle.description}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>


      </div>
    </div>
  );
}

export default Profile;