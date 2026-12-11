import { initializeApp } from "https://www.gstatic.com/firebasejs/12.14.0/firebase-app.js";

import {
    getDatabase,
    ref,
    child,
    get,
    push,
    set,
    update,
    remove,
    onValue,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.14.0/firebase-database.js";

import {
    getAuth,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.14.0/firebase-auth.js";

import {
    getStorage,
    ref as storageRef,
    uploadBytes,
    getBytes,
    deleteObject,
    getDownloadURL
} from "https://www.gstatic.com/firebasejs/12.14.0/firebase-storage.js";

// Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyBaGMizeCpIfqAlepuvo1XbNkEAl9FQ-v8",
    authDomain: "cmsdemo-7c83f.firebaseapp.com",
    projectId: "cmsdemo-7c83f",
    databaseURL: "https://cmsdemo-7c83f-default-rtdb.firebaseio.com",
    storageBucket: "cmsdemo-7c83f.firebasestorage.app",
    messagingSenderId: "328134493482",
    appId: "1:328134493482:web:fb039c9e9a9fa873474a53"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);
const auth = getAuth(app);
const storage = getStorage(app);

export {
    database,
    ref,
    child,
    get,
    push,
    set,
    update,
    remove,
    onValue,
    serverTimestamp,
    auth,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    storage,
    storageRef,
    uploadBytes,
    getBytes,
    deleteObject,
    getDownloadURL
};
