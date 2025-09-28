import { useState } from 'react'
import homebeeLogo from '/homebee.svg';
import './App.css'
import Signup from './Signup';
import Signin from './Signin';

function App() {
  const [user, setUser] = useState(null);
  const [showSignin, setShowSignin] = useState(true);

  const handleSignupSuccess = () => {
    setShowSignin(true);
  };

  const handleSigninSuccess = (userData) => {
    setUser(userData);
  };

  if (user) {
    return (
      <div className="welcome">
        <h2>Welcome, {user.name}!</h2>
        <button onClick={() => setUser(null)}>Sign Out</button>
      </div>
    );
  }

  return (
    <div className="auth-container">
      <img src={homebeeLogo} alt="Homebee Logo" style={{ width: 80, display: 'block', margin: '0 auto 1rem' }} />
      {showSignin ? (
        <>
          <Signin onSigninSuccess={handleSigninSuccess} />
          <p>Don't have an account? <button onClick={() => setShowSignin(false)}>Sign Up</button></p>
        </>
      ) : (
        <>
          <Signup onSignupSuccess={handleSignupSuccess} />
          <p>Already have an account? <button onClick={() => setShowSignin(true)}>Sign In</button></p>
        </>
      )}
    </div>
  );
}

export default App
