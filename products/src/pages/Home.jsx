import { useState, useEffect } from 'react';
import { supabase } from '../../supabaseClient';
import Dashboard from "./Dashboard";
import SignIn from "./Login";
import SignUp from "./SignUp";

function App() {
  const [session, setSession] = useState(null);
  const [showSignUp, setShowSignUp] = useState(false);

  // ត្រួតពិនិត្យ Session នៅពេល Component ត្រូវបាន Mount និងពេលមានការផ្លាស់ប្តូរនៃ Authentication State
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  // បើមាន Session (Logged In) បង្ហាញ Dashboard
  if (session) {
    return <Dashboard user={session.user} />;
  }

  // បើមិនទាន់ Logged In បង្ហាញទំព័រ Login ឬ Sign Up
  return (
    <div style={{ textAlign: 'center', fontFamily: 'sans-serif' }}>
      <h1>សូមស្វាគមន៍មកកាន់ Website របស់យើង</h1>
      
      {showSignUp ? <SignUp /> : <SignIn />}

      <p style={{ marginTop: '20px' }}>
        {showSignUp ? "មានគណនីហើយមែនទេ?" : "មិនទាន់មានគណនីមែនទេ?"}
        <button 
          onClick={() => setShowSignUp(!showSignUp)} 
          style={{ marginLeft: '10px', color: 'blue', border: 'none', background: 'none', cursor: 'pointer', textDecoration: 'underline' }}
        >
          {showSignUp ? "ចូលប្រើប្រាស់នៅទីនេះ" : "ចុះឈ្មោះនៅទីនេះ"}
        </button>
      </p>
    </div>
  );
}

export default App;