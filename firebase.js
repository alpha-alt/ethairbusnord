import { initializeApp } from "firebase/app";

import { getAnalytics } from "firebase/analytics";
import { collection, getFirestore, query } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use

// https://firebase.google.com/docs/web/setup#available-libraries


// Your web app's Firebase configuration

// For Firebase JS SDK v7.20.0 and later, measurementId is optional

const firebaseConfig = {

    apiKey: "AIzaSyAj2G7vZP2btulfHx06ry410C2suRc9_f8",
    authDomain: "ethairbus.firebaseapp.com",
    projectId: "ethairbus",
    storageBucket: "ethairbus.appspot.com",
    messagingSenderId: "980063846488",
    appId: "1:980063846488:web:7477b1a86f76b49ea34a2d"



};


// Initialize Firebase

const app = initializeApp(firebaseConfig);

const db=getFirestore(app)
export default db