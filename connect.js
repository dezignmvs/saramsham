import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getFirestore, collection, getDocs, getDoc, addDoc, updateDoc, deleteDoc, doc } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyB-vpLBs9EMwAS31C9SJvTIGdWnW0NJ19Y",
    authDomain: "saramsham-monthly-magazine.firebaseapp.com",
    projectId: "saramsham-monthly-magazine",
    storageBucket: "saramsham-monthly-magazine.firebasestorage.app",
    messagingSenderId: "611185347432",
    appId: "1:611185347432:web:f5508ced409aa8d95024dd",
    measurementId: "G-BR3G6N60EY"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Cloudinary Configuration
const cloudinaryConfig = {
    cloudName: "da6fjyirm",
    uploadPreset: "saramsham" // Ensure you use an unsigned upload preset
};

/**
 * Uploads a file to Cloudinary
 * @param {File} file 
 * @returns {Promise<string>} The secure URL of the uploaded image
 */
async function uploadToCloudinary(file) {
    const url = `https://api.cloudinary.com/v1_1/${cloudinaryConfig.cloudName}/image/upload`;
    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", cloudinaryConfig.uploadPreset);

    try {
        const response = await fetch(url, {
            method: "POST",
            body: formData
        });
        const data = await response.json();
        return data.secure_url;
    } catch (error) {
        console.error("Error uploading to Cloudinary:", error);
        throw error;
    }
}

export { db, collection, getDocs, getDoc, addDoc, updateDoc, deleteDoc, doc, uploadToCloudinary };
