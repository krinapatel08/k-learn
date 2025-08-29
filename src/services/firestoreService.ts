import { 
  collection, 
  addDoc, 
  getDocs, 
  doc, 
  updateDoc, 
  deleteDoc, 
  query, 
  orderBy,
  where 
} from 'firebase/firestore';
import { db, firebaseAppId } from '../firebase.js';
import { LearningPath } from './geminiService';

const getLearningPathsCollection = (userId: string) => {
  return collection(db, `artifacts/${firebaseAppId}/users/${userId}/learningPaths`);
};

// Local storage fallback functions
const getLocalStorageKey = (userId: string) => `k-learn-paths-${userId}`;

const saveToLocalStorage = (userId: string, paths: LearningPath[]) => {
  try {
    localStorage.setItem(getLocalStorageKey(userId), JSON.stringify(paths));
  } catch (error) {
    console.error('Error saving to localStorage:', error);
  }
};

const loadFromLocalStorage = (userId: string): LearningPath[] => {
  try {
    const stored = localStorage.getItem(getLocalStorageKey(userId));
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error loading from localStorage:', error);
    return [];
  }
};

export const saveLearningPath = async (userId: string, learningPath: LearningPath): Promise<string> => {
  try {
    const pathWithTimestamp = {
      ...learningPath,
      id: `local_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      createdAt: new Date(),
    };

    // Try Firebase first
    try {
      const docRef = await addDoc(getLearningPathsCollection(userId), pathWithTimestamp);
      pathWithTimestamp.id = docRef.id;
    } catch (firebaseError) {
      console.warn('Firebase save failed, using local storage:', firebaseError);
    }

    // Always save to local storage as backup
    const existingPaths = loadFromLocalStorage(userId);
    existingPaths.unshift(pathWithTimestamp);
    saveToLocalStorage(userId, existingPaths);

    return pathWithTimestamp.id;
  } catch (error) {
    console.error('Error saving learning path:', error);
    throw new Error('Failed to save learning path');
  }
};

export const getSavedLearningPaths = async (userId: string): Promise<LearningPath[]> => {
  try {
    let paths: LearningPath[] = [];

    // Try Firebase first
    try {
      const q = query(
        getLearningPathsCollection(userId),
        orderBy('createdAt', 'desc')
      );
      
      const querySnapshot = await getDocs(q);
      
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        paths.push({
          id: doc.id,
          ...data,
          createdAt: data.createdAt?.toDate() || new Date(),
        } as LearningPath);
      });
    } catch (firebaseError) {
      console.warn('Firebase load failed, using local storage:', firebaseError);
    }

    // If Firebase failed or returned no results, try local storage
    if (paths.length === 0) {
      paths = loadFromLocalStorage(userId);
    }

    return paths;
  } catch (error) {
    console.error('Error fetching learning paths:', error);
    // Fallback to local storage
    return loadFromLocalStorage(userId);
  }
};

export const updateLearningPath = async (
  userId: string, 
  pathId: string, 
  updates: Partial<LearningPath>
): Promise<void> => {
  try {
    // Try Firebase first
    try {
      const pathRef = doc(getLearningPathsCollection(userId), pathId);
      await updateDoc(pathRef, {
        ...updates,
        updatedAt: new Date(),
      });
    } catch (firebaseError) {
      console.warn('Firebase update failed, using local storage:', firebaseError);
    }

    // Update local storage
    const existingPaths = loadFromLocalStorage(userId);
    const updatedPaths = existingPaths.map(path => 
      path.id === pathId ? { ...path, ...updates, updatedAt: new Date() } : path
    );
    saveToLocalStorage(userId, updatedPaths);
  } catch (error) {
    console.error('Error updating learning path:', error);
    throw new Error('Failed to update learning path');
  }
};

export const deleteLearningPath = async (userId: string, pathId: string): Promise<void> => {
  try {
    // Try Firebase first
    try {
      const pathRef = doc(getLearningPathsCollection(userId), pathId);
      await deleteDoc(pathRef);
    } catch (firebaseError) {
      console.warn('Firebase delete failed, using local storage:', firebaseError);
    }

    // Delete from local storage
    const existingPaths = loadFromLocalStorage(userId);
    const filteredPaths = existingPaths.filter(path => path.id !== pathId);
    saveToLocalStorage(userId, filteredPaths);
  } catch (error) {
    console.error('Error deleting learning path:', error);
    throw new Error('Failed to delete learning path');
  }
};