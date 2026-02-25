import { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';
import SignIn from './pages/Login';
import SignUp from './pages/SignUp';
import Dashboard from './pages/Dashboard';

function App() {
  const [session, setSession] = useState(null);
  const [isNewUser, setIsNewUser] = useState(false);

  useEffect(() => {
    // ពិនិត្យ Session ពេលបច្ចុប្បន្ន
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    // ចាប់យកការប្តូរស្ថានភាព Auth
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  // បើបាន Login រួចហើយ ឱ្យចូល Dashboard តែម្តង
  if (session) {
    return <Dashboard session={session} />;
  }

  // បើមិនទាន់ Login បង្ហាញទំព័រ Login/Register
  return (
    <div style={{ fontFamily: 'Arial, sans-serif' }}>
      {isNewUser ? <SignUp /> : <SignIn />}
      
      <div style={{ textAlign: 'center', marginTop: '10px' }}>
        <button 
          onClick={() => setIsNewUser(!isNewUser)} 
          style={{ background: 'none', border: 'none', color: '#007bff', cursor: 'pointer', textDecoration: 'underline' }}
        >
          {isNewUser ? "Already have an account? Sign In" : "Don't have an account? Sign Up"}
        </button>
      </div>
    </div>
  );
}

export default App;