import { initializeApp } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-app.js";
import { getDatabase, ref, set, push, get, child } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-database.js";

const firebaseConfig = {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId: import.meta.env.VITE_FIREBASE_APP_ID
};

const app = initializeApp(firebaseConfig);

const database = getDatabase(app);

let saveForm = (msg) => {
    const formRef = ref(database, 'form');
    const newFormRef = push(formRef);

    return set(newFormRef, { msg: msg, timestamp: Date.now() })
        .then(() => {
            return {
                status: true,
                message: 'Form saved',
                id: newFormRef.key 
            }
        })
        .catch((error) => {
            console.error("Error saving form: ", error);
            return {
                status: false,
                message: "Error saving form: "
            }
        });
};

const getFormById = async (id) => {
    const dbRef = ref(database);
    const snapshot = await get(child(dbRef, `form/${id}`));

    try {
        if (snapshot.exists()) {
            return snapshot.val();
        } else {
            console.log("No hay datos disponibles para este ID");
            return null;
        }
    } catch (error) {
        console.error("Error al obtener datos:", error);
        return null;
    }
};

export { saveForm, getFormById };