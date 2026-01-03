import { 
  collection, 
  addDoc, 
  getDocs, 
  getDoc, 
  doc, 
  updateDoc, 
  deleteDoc, 
  query, 
  where, 
  orderBy 
} from 'firebase/firestore';
import { db } from './firebase';
import { interactionService } from './interactionService';

const CUSTOMERS_COLLECTION = 'customers';

export const customerService = {
  async createCustomer(customerData) {
    try {
      const docRef = await addDoc(collection(db, CUSTOMERS_COLLECTION), {
        ...customerData,
        created_at: new Date().toISOString()
      });
      return docRef.id;
    } catch (error) {
      throw error;
    }
  },

  async getCustomers(userId) {
    try {
      const q = query(
        collection(db, CUSTOMERS_COLLECTION),
        where('user_id', '==', userId),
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
  },

  async getCustomer(customerId) {
    try {
      const docRef = doc(db, CUSTOMERS_COLLECTION, customerId);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        return { id: docSnap.id, ...docSnap.data() };
      }
      return null;
    } catch (error) {
      throw error;
    }
  },

  async updateCustomer(customerId, updateData) {
    try {
      const docRef = doc(db, CUSTOMERS_COLLECTION, customerId);
      await updateDoc(docRef, {
        ...updateData,
        updated_at: new Date().toISOString()
      });
    } catch (error) {
      throw error;
    }
  },

  async deleteCustomer(customerId) {
    try {
      // First delete all interactions for this customer
      const interactions = await interactionService.getCustomerInteractions(customerId);
      for (const interaction of interactions) {
        const interactionRef = doc(db, 'interactions', interaction.id);
        await deleteDoc(interactionRef);
      }
      
      // Then delete the customer
      const docRef = doc(db, CUSTOMERS_COLLECTION, customerId);
      await deleteDoc(docRef);
    } catch (error) {
      throw error;
    }
  },

  async searchCustomers(userId, searchTerm) {
    try {
      const customers = await this.getCustomers(userId);
      return customers.filter(customer => 
        customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        customer.email.toLowerCase().includes(searchTerm.toLowerCase())
      );
    } catch (error) {
      throw error;
    }
  },

  async getUpcomingFollowUps(userId) {
    try {
      const customers = await this.getCustomers(userId);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      return customers
        .filter(customer => customer.follow_up_date)
        .filter(customer => new Date(customer.follow_up_date) >= today)
        .sort((a, b) => new Date(a.follow_up_date) - new Date(b.follow_up_date));
    } catch (error) {
      throw error;
    }
  },

  async checkDuplicateEmail(userId, email, excludeCustomerId = null) {
    try {
      const customers = await this.getCustomers(userId);
      return customers.some(customer => 
        customer.email.toLowerCase() === email.toLowerCase() && 
        customer.id !== excludeCustomerId
      );
    } catch (error) {
      throw error;
    }
  },

  getFollowUpStatus(followUpDate) {
    if (!followUpDate) return 'none';
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const followUp = new Date(followUpDate);
    followUp.setHours(0, 0, 0, 0);
    
    if (followUp < today) return 'overdue';
    if (followUp.getTime() === today.getTime()) return 'today';
    return 'upcoming';
  }
};
