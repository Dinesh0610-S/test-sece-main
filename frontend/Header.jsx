import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

function Header() {
    const { user, logout } = useContext(AuthContext);

    return (
        <header>
            {!user ? (
                <div>
                    <Link to="/signin">Sign In</Link>
                    <Link to="/signup">Sign Up</Link>
                </div>
            ) : (
                <div>
                    <span>Welcome, {user.username}!</span>
                    <button onClick={logout}>Logout</button>
                </div>
            )}
        </header>
    );
}

export default Header;