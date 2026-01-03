import { 
  collection, 
  addDoc, 
  getDocs, 
  query, 
  where, 
  orderBy 
} from 'firebase/firestore';
import { db } from './firebase';

const INTERACTIONS_COLLECTION = 'interactions';

export const interactionService = {
  async createInteraction(interactionData) {
    try {
      const docRef = await addDoc(collection(db, INTERACTIONS_COLLECTION), {
        ...interactionData,
        created_at: new Date().toISOString()
      });
      return docRef.id;
    } catch (error) {
      throw error;
    }
  },

  async getCustomerInteractions(customerId) {
    try {
      const q = query(
        collection(db, INTERACTIONS_COLLECTION),
        where('customer_id', '==', customerId),
        orderBy('created_at', 'desc')
      );
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
    } catch (error) {
      throw error;
    }
  }
};
