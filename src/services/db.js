import { db, auth } from '../firebase';
import { collection, addDoc, getDocs, updateDoc, doc, query, orderBy } from 'firebase/firestore';
import { signInWithEmailAndPassword, signOut } from 'firebase/auth';

// Collection Reference
const grievanceCollection = collection(db, 'grievances');

// --- Grievance Functions ---

// Add a new grievance
export const addGrievance = async (grievanceData) => {
    try {
        const docRef = await addDoc(grievanceCollection, {
            ...grievanceData,
            createdAt: new Date(), // Use server timestamp in real app, Date for now
        });
        return docRef.id;
    } catch (e) {
        console.error("Error adding document: ", e);
        throw e;
    }
};

// Get all grievances (Admin)
export const getAllGrievances = async () => {
    try {
        const q = query(grievanceCollection, orderBy("createdAt", "desc"));
        const querySnapshot = await getDocs(q);
        return querySnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data(),
            // Convert Firestore Timestamp to readable date if needed, or keep logic simple
            date: doc.data().date || new Date().toLocaleDateString()
        }));
    } catch (e) {
        console.error("Error getting documents: ", e);
        throw e;
    }
};

// Update status
export const updateGrievanceStatus = async (id, newStatus) => {
    try {
        const grievanceRef = doc(db, 'grievances', id);
        await updateDoc(grievanceRef, {
            status: newStatus
        });
    } catch (e) {
        console.error("Error updating status: ", e);
        throw e;
    }
}

// --- Auth Functions ---

export const loginAdmin = async (email, password) => {
    try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        return userCredential.user;
    } catch (error) {
        throw error;
    }
}

export const logoutAdmin = async () => {
    return await signOut(auth);
}
