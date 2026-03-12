import React, { createContext, useContext, useEffect, useState } from 'react';
import {
    onAuthStateChanged,
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    signInWithPopup,
    signInWithRedirect,
    getRedirectResult,
    signInAnonymously,
    sendPasswordResetEmail,
    signOut
} from 'firebase/auth';
import { auth, googleProvider, githubProvider } from '../firebase';

const AuthContext = createContext();

export function useAuth() {
    return useContext(AuthContext);
}

export function AuthProvider({ children }) {
    const [currentUser, setCurrentUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        // onAuthStateChanged fires immediately with the current auth user.
        // We set loading=false as soon as we get the first callback — this is
        // the fastest path. getRedirectResult runs in parallel as a side-effect
        // only relevant after OAuth redirect flows; it must NOT block the spinner.
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            setCurrentUser(user);
            setLoading(false);
            setError(null);
        }, (err) => {
            setError(err);
            setLoading(false);
        });

        // Non-blocking: handle redirect result without delaying first render
        getRedirectResult(auth)
            .then((result) => {
                if (result?.user) {
                    setCurrentUser(result.user);
                }
            })
            .catch((err) => {
                // Redirect errors are non-fatal; just log them
                console.warn('Redirect result error:', err.code, err.message);
            });

        return unsubscribe;
    }, []);

    function login(email, password) {
        return signInWithEmailAndPassword(auth, email, password);
    }

    function signup(email, password) {
        return createUserWithEmailAndPassword(auth, email, password);
    }

    async function loginWithGoogle() {
        try {
            return await signInWithPopup(auth, googleProvider);
        } catch (err) {
            // Popup may be blocked in some browsers/environments; fallback to redirect.
            if (err?.code === 'auth/popup-blocked' || err?.code === 'auth/popup-closed-by-user') {
                return await signInWithRedirect(auth, googleProvider);
            }
            throw err;
        }
    }

    async function loginWithGithub() {
        try {
            return await signInWithPopup(auth, githubProvider);
        } catch (err) {
            if (err?.code === 'auth/popup-blocked' || err?.code === 'auth/popup-closed-by-user') {
                return await signInWithRedirect(auth, githubProvider);
            }
            throw err;
        }
    }

    function loginAsGuest() {
        return signInAnonymously(auth);
    }

    function resetPassword(email) {
        return sendPasswordResetEmail(auth, email);
    }

    function logout() {
        return signOut(auth);
    }

    const value = {
        currentUser,
        loading,
        error,
        login,
        signup,
        loginWithGoogle,
        loginWithGithub,
        loginAsGuest,
        resetPassword,
        logout
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}
