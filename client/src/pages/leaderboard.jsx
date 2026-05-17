import { useEffect, useState } from 'react';
import api from '../services/api';

function Leaderboard() {
    const [users, setUsers] = useState([]);

    const fetchLeaderboard = async () => {
        try {
            const response = await api.get('/puzzle/leaderboard');
            setUsers(response.data);
        } catch (error) {
            console.error(error);
            alert('Failed to fetch leaderboard');
        }
    };

    useEffect(() => {
        fetchLeaderboard();
    }, []);

    return (
        <div className="page-container">
            <div className="card">
                <h1>Leaderboard</h1>
                <table className="leaderboard-table">
                    <thead>
                        <tr>
                            <th>Rank</th>
                            <th>Username</th>
                            <th>Total Score</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((user, index) => (
                            <tr key={user.id}>
                                <td>
                                    <span className="rank">{index + 1}</span>
                                </td>
                                <td>
                                    <span className="username">{user.username}</span>
                                </td>
                                <td>
                                    <span className="score">{user.score}</span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default Leaderboard;
                                    