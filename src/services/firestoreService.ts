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

export const saveLearningPath = async (userId: string, learningPath: LearningPath): Promise<string> => {
  try {
    const pathWithTimestamp = {
      ...learningPath,
      createdAt: new Date(),
    };

    const docRef = await addDoc(getLearningPathsCollection(userId), pathWithTimestamp);
    return docRef.id;
  } catch (error) {
    console.error('Error saving learning path:', error);
    throw new Error('Failed to save learning path');
  }
};

export const getSavedLearningPaths = async (userId: string): Promise<LearningPath[]> => {
  try {
    const q = query(
      getLearningPathsCollection(userId),
      orderBy('createdAt', 'desc')
    );
    
    const querySnapshot = await getDocs(q);
    const paths: LearningPath[] = [];

    querySnapshot.forEach((doc) => {
      const data = doc.data();
      paths.push({
        id: doc.id,
        ...data,
        createdAt: data.createdAt?.toDate() || new Date(),
      } as LearningPath);
    });

    return paths;
  } catch (error) {
    console.error('Error fetching learning paths:', error);
    throw new Error('Failed to fetch saved learning paths');
  }
};

export const updateLearningPath = async (
  userId: string, 
  pathId: string, 
  updates: Partial<LearningPath>
): Promise<void> => {
  try {
    const pathRef = doc(getLearningPathsCollection(userId), pathId);
    await updateDoc(pathRef, {
      ...updates,
      updatedAt: new Date(),
    });
  } catch (error) {
    console.error('Error updating learning path:', error);
    throw new Error('Failed to update learning path');
  }
};

export const deleteLearningPath = async (userId: string, pathId: string): Promise<void> => {
  try {
    const pathRef = doc(getLearningPathsCollection(userId), pathId);
    await deleteDoc(pathRef);
  } catch (error) {
    console.error('Error deleting learning path:', error);
    throw new Error('Failed to delete learning path');
  }
};