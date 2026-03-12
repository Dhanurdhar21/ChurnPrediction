import { db } from '../firebase'
import { doc, getDoc, setDoc } from 'firebase/firestore'

/**
 * Fetch the dataset for a specific user
 * @param {string} userId - The Firebase Auth UID
 * @returns {Promise<Object|null>} The user's dataset or null if not found
 */
export async function getUserDataset(userId) {
    if (!userId) return null;
    const docRef = doc(db, 'datasets', userId);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
        return docSnap.data();
    }
    return null;
}

/**
 * Save or update the dataset for a specific user
 * @param {string} userId - The Firebase Auth UID
 * @param {Object} datasetData - The dataset object to save
 */
export async function saveUserDataset(userId, datasetData) {
    if (!userId) throw new Error("User ID is required");
    const docRef = doc(db, 'datasets', userId);
    // Use merge:true to update existing fields without overwriting the whole document if not needed
    await setDoc(docRef, datasetData, { merge: true });
}
