import { db, auth } from '../firebaseConfig';
import {
    doc,
    getDoc,
    setDoc,
    collection,
    addDoc,
    updateDoc,
    arrayUnion,
    serverTimestamp
} from 'firebase/firestore';

/**
 * DatabaseService manages User profiles, Team creation, and Squad management.
 * All functions use Firebase Firestore.
 */

// Task: getUserData(userId)
// Returns the user's profile from the "users" collection.
export const getUserData = async (userId) => {
    try {
        const userRef = doc(db, "users", userId);
        const userSnap = await getDoc(userRef);

        if (userSnap.exists()) {
            return userSnap.data();
        } else {
            console.log("No such user found!");
            return null;
        }
    } catch (error) {
        console.error("Error fetching user data:", error);
        throw error;
    }
};

// Task: createTeam(teamName, ownerId)
// Creates a new document in the "teams" collection.
export const createTeam = async (teamName, ownerId) => {
    try {
        const teamRef = await addDoc(collection(db, "teams"), {
            name: teamName,
            ownerId: ownerId,
            squad: [], // Initial empty squad
            createdAt: serverTimestamp() // Official Firebase timestamp
        });
        console.log("Team created with ID: ", teamRef.id);
        return teamRef.id;
    } catch (error) {
        console.error("Error creating team:", error);
        throw error;
    }
};

// Task: joinTeam(teamId, userId)
// Adds the userId to the squad array of a team using arrayUnion.
export const joinTeam = async (teamId, userId) => {
    try {
        const teamRef = doc(db, "teams", teamId);
        await updateDoc(teamRef, {
            squad: arrayUnion(userId)
        });
        console.log(`User ${userId} joined team ${teamId}`);
        return true;
    } catch (error) {
        console.error("Error joining team:", error);
        throw error;
    }
};
