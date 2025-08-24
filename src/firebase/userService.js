// firebase/userService.js
import { 
  collection, 
  doc, 
  setDoc, 
  getDoc, 
  getDocs,
  query,
  orderBy,
  serverTimestamp
} from 'firebase/firestore';
import { db } from './firebase';

const COLLECTION_NAME = 'users';

// Save user to Firestore
export const saveUser = async (user) => {
  if (!user || !user.uid) return null;
  
  try {
    const userRef = doc(db, COLLECTION_NAME, user.uid);
    const userSnap = await getDoc(userRef);
    
    // User data to save
    const userData = {
      uid: user.uid,
      email: user.email || '',
      displayName: user.displayName || '',
      photoURL: user.photoURL || '',
      lastLogin: serverTimestamp(),
    };
    
    // If user doesn't exist, add createdAt timestamp
    if (!userSnap.exists()) {
      userData.createdAt = serverTimestamp();
    }
    
    // Update or create user document
    await setDoc(userRef, userData, { merge: true });
    
    return {
      id: user.uid,
      ...userData
    };
  } catch (error) {
    console.error('Error saving user:', error);
    throw error;
  }
};

// Get all users
export const getAllUsers = async () => {
  try {
    const querySnapshot = await getDocs(
      query(collection(db, COLLECTION_NAME), orderBy('createdAt', 'desc'))
    );
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    console.error('Error fetching users:', error);
    throw error;
  }
};

// Get user by ID
export const getUserById = async (userId) => {
  try {
    const docRef = doc(db, COLLECTION_NAME, userId);
    const docSnap = await getDoc(docRef);
    
    if (docSnap.exists()) {
      return {
        id: docSnap.id,
        ...docSnap.data()
      };
    } else {
      return null;
    }
  } catch (error) {
    console.error('Error fetching user:', error);
    throw error;
  }
};

// Get user statistics
export const getUserStats = async () => {
  try {
    const users = await getAllUsers();
    
    const stats = {
      totalUsers: users.length,
      // You can add more stats here as needed
    };
    
    return stats;
  } catch (error) {
    console.error('Error fetching user stats:', error);
    throw error;
  }
};
