import { useState } from 'react';
import { supabase } from '../../supabaseClient';

const SignIn = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  // ចូលប្រើដោយ Email & Password
  const handleEmailLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) alert(error.message);
    setLoading(false);
  };

  // ចូលប្រើដោយ Google
  const handleGoogleLogin = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: window.location.origin }
    });
    if (error) alert(error.message);
  };

  return (
    <div style={styles.container}>
      <h2>Sign In</h2>
      <form onSubmit={handleEmailLogin} style={styles.form}>
        <input 
          type="email" 
          placeholder="Email Address" 
          value={email}
          onChange={(e) => setEmail(e.target.value)} 
          style={styles.input}
          required
        />
        <input 
          type="password" 
          placeholder="Password" 
          value={password}
          onChange={(e) => setPassword(e.target.value)} 
          style={styles.input}
          required
        />
        <button type="submit" disabled={loading} style={styles.loginBtn}>
          {loading ? 'Loading...' : 'Login with Email'}
        </button>
      </form>

      <div style={styles.divider}>OR</div>

      <button onClick={handleGoogleLogin} style={styles.googleBtn}>
        <img src="https://uid-tg.com/assets/img/google.png" alt="G" style={styles.icon} />
        Continue with Google
      </button>
    </div>
  );
};

const styles = {
  container: { maxWidth: '400px', margin: '50px auto', padding: '20px', border: '1px solid #ddd', borderRadius: '8px', textAlign: 'center' },
  form: { display: 'flex', flexDirection: 'column', gap: '10px' },
  input: { padding: '10px', borderRadius: '4px', border: '1px solid #ccc' },
  loginBtn: { padding: '10px', backgroundColor: '#333', color: 'white', border: 'none', cursor: 'pointer', borderRadius: '4px' },
  divider: { margin: '20px 0', color: '#888' },
  googleBtn: { width: '100%', padding: '10px', backgroundColor: '#fff', border: '1px solid #ddd', cursor: 'pointer', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' },
  icon: { width: '18px' }
};

export default SignIn;