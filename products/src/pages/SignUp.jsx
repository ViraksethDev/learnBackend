import { useState } from 'react';
import { supabase } from '../../supabaseClient';

const SignUp = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSignUp = async (e) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.auth.signUp({ email, password });
    if (error) alert(error.message);
    else alert('Check your email for the confirmation link!');
    setLoading(false);
  };

  return (
    <div style={styles.container}>
      <h2>Create Account</h2>
      <form onSubmit={handleSignUp} style={styles.form}>
        <input type="email" placeholder="Email" onChange={(e) => setEmail(e.target.value)} style={styles.input} required />
        <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} style={styles.input} required />
        <button type="submit" disabled={loading} style={styles.btn}>Sign Up</button>
      </form>
    </div>
  );
};

const styles = {
  container: { maxWidth: '400px', margin: '20px auto', textAlign: 'center' },
  form: { display: 'flex', flexDirection: 'column', gap: '10px' },
  input: { padding: '10px', borderRadius: '4px', border: '1px solid #ccc' },
  btn: { padding: '10px', backgroundColor: '#28a745', color: 'white', border: 'none', cursor: 'pointer' }
};

export default SignUp;