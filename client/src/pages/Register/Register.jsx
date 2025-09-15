import React, { useState, useEffect } from 'react';
import { Footer, Navbar } from '../../components';
import { Link, useNavigate } from 'react-router-dom';
import { auth, db } from '../firebase/firebase-config';
import {
  createUserWithEmailAndPassword,
  updateProfile,
  onAuthStateChanged,
} from 'firebase/auth';
import { collection, getDocs, query, where, setDoc, doc } from 'firebase/firestore';
import './Register.css';

const Register = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        navigate(-1); // Redirect to the last page
      }
    });
    return () => unsubscribe();
  }, [navigate]);

  const validatePassword = (password) => {
    return /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/.test(password);
  };

  const isDisplayNameUnique = async (displayName) => {
    const usersCollection = collection(db, 'users');
    const q = query(usersCollection, where('displayName', '==', displayName));
    const querySnapshot = await getDocs(q);
    return querySnapshot.empty;
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError(''); // Reset error message
    setSuccess(''); // Reset success message

    if (!validatePassword(password)) {
      setError('Password must be at least 8 characters long and contain both letters and numbers.');
      return;
    }

    if (!(await isDisplayNameUnique(name))) {
      setError('Display name is already taken.');
      return;
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(userCredential.user, { displayName: name });

      // Add user data to Firestore collection with document as user uid
      const userDocRef = doc(db, 'users', userCredential.user.uid);
      await setDoc(userDocRef, {
        uid: userCredential.user.uid,
        displayName: name, // Use the provided name instead of userCredential.user.displayName
        email: userCredential.user.email,
        role: "user",
        phone: "",
        address: "",
        cartItems: [],
        wishlist: [],
        reviews: [],
        ratings: [],
        totalReviews: 0,
        orders: [],
      });

      setSuccess('Registration successful! Redirecting to login...');
      navigate('/');
    } catch (error) {
      console.error('Error writing document: ', error);
      setError('Error registering: ' + error.message);
    }
  };

  return (
    <>
      <Navbar />
      <div className='register-container'>
        <h1 className='register-title'>Register</h1>
        <hr />
        {error && <div className='register-alert register-alert-danger'>{error}</div>}
        {success && <div className='register-alert register-alert-success'>{success}</div>}
        <div className='register-row'>
          <div className='register-col'>
            <form onSubmit={handleRegister}>
              <div className='register-form-group'>
                <label htmlFor='name'>Full Name</label>
                <input
                  type='text'
                  className='register-form-control'
                  id='name'
                  placeholder='Enter Your Name'
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div className='register-form-group'>
                <label htmlFor='email'>Email address</label>
                <input
                  type='email'
                  className='register-form-control'
                  id='email'
                  placeholder='name@example.com'
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className='register-form-group'>
                <label htmlFor='password'>Password</label>
                <input
                  type='password'
                  className='register-form-control'
                  id='password'
                  placeholder='Password'
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              <div className='register-form-group'>
                <p>
                  Already have an account?{' '}
                  <Link to='/login' className='register-login-link'>
                    Login
                  </Link>
                </p>
              </div>
              <div className='register-text-center'>
                <button className='register-button btn btn-dark' type='submit'>
                  Register
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Register;