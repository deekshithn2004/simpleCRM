import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { customerService } from '../services/customerService';
import { interactionService } from '../services/interactionService';

function CustomerDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  
  const [customer, setCustomer] = useState(null);
  const [interactions, setInteractions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showInteractionForm, setShowInteractionForm] = useState(false);
  const [showEditForm, setShowEditForm] = useState(false);
  const [generalNotes, setGeneralNotes] = useState('');
  const [importantNote, setImportantNote] = useState('');
  
  const [interactionData, setInteractionData] = useState({
    note: '',
    type: 'call'
  });
  
  const [editData, setEditData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    status: 'Lead',
    follow_up_date: ''
  });

  useEffect(() => {
    loadCustomerData();
  }, [id, currentUser]);

  async function loadCustomerData() {
    try {
      const [customerData, interactionsData] = await Promise.all([
        customerService.getCustomer(id),
        interactionService.getCustomerInteractions(id)
      ]);
      
      if (customerData && customerData.user_id === currentUser.uid) {
        setCustomer(customerData);
        setGeneralNotes(customerData.general_notes || '');
        setImportantNote(customerData.important_note || '');
        setEditData({
          name: customerData.name,
          email: customerData.email,
          phone: customerData.phone || '',
          company: customerData.company || '',
          status: customerData.status,
          follow_up_date: customerData.follow_up_date || ''
        });
        setInteractions(interactionsData);
      } else {
        navigate('/customers');
      }
    } catch (error) {
      console.error('Error loading customer data:', error);
      navigate('/customers');
    } finally {
      setLoading(false);
    }
  }

  async function handleInteractionSubmit(e) {
    e.preventDefault();
    
    try {
      await interactionService.createInteraction({
        customer_id: id,
        note: interactionData.note,
        type: interactionData.type
      });
      
      setInteractionData({ note: '', type: 'call' });
      setShowInteractionForm(false);
      loadCustomerData();
    } catch (error) {
      console.error('Error creating interaction:', error);
    }
  }

  async function handleEditSubmit(e) {
    e.preventDefault();
    
    try {
      await customerService.updateCustomer(id, {
        ...editData,
        general_notes: generalNotes,
        important_note: importantNote
      });
      setShowEditForm(false);
      loadCustomerData();
    } catch (error) {
      console.error('Error updating customer:', error);
    }
  }

  async function saveNotes() {
    try {
      await customerService.updateCustomer(id, {
        general_notes: generalNotes,
        important_note: importantNote
      });
      loadCustomerData();
    } catch (error) {
      console.error('Error saving notes:', error);
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'Lead': return 'bg-yellow-100 text-yellow-800';
      case 'Contacted': return 'bg-blue-100 text-blue-800';
      case 'Converted': return 'bg-green-100 text-green-800';
      case 'Lost': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="p-8">
        <div className="text-center">Loading...</div>
      </div>
    );
  }

  if (!customer) {
    return (
      <div className="p-8">
        <div className="text-center">Customer not found</div>
      </div>
    );
  }

  return (
    <div className="p-8">
      {/* Header Section */}
      <div className="mb-6">
        <button
          onClick={() => navigate('/customers')}
          className="text-indigo-600 hover:text-indigo-800 mb-4 flex items-center transition-colors"
        >
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Customers
        </button>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{customer.name}</h1>
            {customer.company && (
              <p className="text-gray-600">{customer.company}</p>
            )}
          </div>
          <button
            onClick={() => setShowEditForm(true)}
            className="btn-primary mt-4 sm:mt-0"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
            Edit Customer
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          {/* Customer Information Card */}
          <div className="card">
            <div className="card-header">
              <h2 className="text-xl font-semibold text-gray-900">Customer Information</h2>
            </div>
            <div className="card-body space-y-4">
              <div>
                <p className="text-sm text-gray-500 mb-1">Email</p>
                <p className="font-medium text-gray-900">{customer.email}</p>
              </div>
              {customer.phone && (
                <div>
                  <p className="text-sm text-gray-500 mb-1">Phone</p>
                  <p className="font-medium text-gray-900">{customer.phone}</p>
                </div>
              )}
              <div>
                <p className="text-sm text-gray-500 mb-1">Status</p>
                <select
                  value={customer.status}
                  onChange={(e) => {
                    const newStatus = e.target.value;
                    customerService.updateCustomer(id, { status: newStatus });
                    loadCustomerData();
                  }}
                  className={`status-badge cursor-pointer transition-all duration-200 hover:shadow-md ${getStatusColor(customer.status)}`}
                >
                  <option value="Lead">Lead</option>
                  <option value="Contacted">Contacted</option>
                  <option value="Converted">Converted</option>
                  <option value="Lost">Lost</option>
                </select>
              </div>
              {customer.follow_up_date && (
                <div>
                  <p className="text-sm text-gray-500 mb-1">Follow-up Date</p>
                  <p className="font-medium text-gray-900">
                    {new Date(customer.follow_up_date).toLocaleDateString()}
                  </p>
                </div>
              )}
              <div>
                <p className="text-sm text-gray-500 mb-1">Created</p>
                <p className="font-medium text-gray-900">{formatDate(customer.created_at)}</p>
              </div>
            </div>
          </div>

          {/* Important Note Section */}
          <div className="bg-gradient-to-r from-red-50 to-red-100 border border-red-200 rounded-xl shadow-sm overflow-hidden">
            <div className="p-6">
              <h2 className="text-xl font-semibold text-red-800 mb-4 flex items-center">
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
                📌 Important Note
              </h2>
              <textarea
                value={importantNote}
                onChange={(e) => setImportantNote(e.target.value)}
                onBlur={saveNotes}
                placeholder="Add important notes that should always be visible..."
                className="w-full px-4 py-3 border border-red-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 bg-white resize-none"
                rows={3}
              />
            </div>
          </div>

          {/* General Notes Section */}
          <div className="card">
            <div className="card-header">
              <h2 className="text-xl font-semibold text-gray-900 flex items-center">
                <svg className="w-5 h-5 mr-2 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                📝 General Notes
              </h2>
            </div>
            <div className="card-body">
              <textarea
                value={generalNotes}
                onChange={(e) => setGeneralNotes(e.target.value)}
                onBlur={saveNotes}
                placeholder="Add general notes about this customer..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                rows={4}
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="card">
            <div className="card-header flex justify-between items-center">
              <h2 className="text-xl font-semibold text-gray-900">Interaction History</h2>
              <button
                onClick={() => setShowInteractionForm(true)}
                className="btn-success"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Add Interaction
              </button>
            </div>
            <div className="card-body">
              {interactions.length === 0 ? (
                <div className="text-center py-8">
                  <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No interactions yet</h3>
                  <p className="text-gray-500 mb-4">Start tracking your communication with this customer</p>
                  <button
                    onClick={() => setShowInteractionForm(true)}
                    className="btn-primary"
                  >
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Add First Interaction
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {interactions.map((interaction) => (
                    <div key={interaction.id} className="bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors">
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center">
                          <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                            interaction.type === 'call' ? 'bg-blue-100 text-blue-800' :
                            interaction.type === 'email' ? 'bg-green-100 text-green-800' :
                            'bg-gray-100 text-gray-800'
                          }`}>
                            {interaction.type.charAt(0).toUpperCase() + interaction.type.slice(1)}
                          </span>
                          <span className="ml-3 text-sm text-gray-500">
                            {formatDate(interaction.created_at)}
                          </span>
                        </div>
                      </div>
                      <p className="text-gray-900">{interaction.note}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {showEditForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-semibold mb-4">Edit Customer</h2>
            <form onSubmit={handleEditSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="Name*"
                required
                value={editData.name}
                onChange={(e) => setEditData({...editData, name: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="email"
                placeholder="Email*"
                required
                value={editData.email}
                onChange={(e) => setEditData({...editData, email: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="tel"
                placeholder="Phone"
                value={editData.phone}
                onChange={(e) => setEditData({...editData, phone: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="text"
                placeholder="Company"
                value={editData.company}
                onChange={(e) => setEditData({...editData, company: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <select
                value={editData.status}
                onChange={(e) => setEditData({...editData, status: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="Lead">Lead</option>
                <option value="Contacted">Contacted</option>
                <option value="Converted">Converted</option>
                <option value="Lost">Lost</option>
              </select>
              <input
                type="date"
                value={editData.follow_up_date}
                onChange={(e) => setEditData({...editData, follow_up_date: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <div className="flex space-x-4">
                <button
                  type="submit"
                  className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600"
                >
                  Save Changes
                </button>
                <button
                  type="button"
                  onClick={() => setShowEditForm(false)}
                  className="bg-gray-300 text-gray-700 px-6 py-2 rounded hover:bg-gray-400"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showInteractionForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-semibold mb-4">Add Interaction</h2>
            <form onSubmit={handleInteractionSubmit} className="space-y-4">
              <select
                value={interactionData.type}
                onChange={(e) => setInteractionData({...interactionData, type: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="call">Call</option>
                <option value="email">Email</option>
                <option value="meeting">Meeting</option>
              </select>
              <textarea
                placeholder="Interaction notes*"
                required
                rows={4}
                value={interactionData.note}
                onChange={(e) => setInteractionData({...interactionData, note: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <div className="flex space-x-4">
                <button
                  type="submit"
                  className="bg-green-500 text-white px-6 py-2 rounded hover:bg-green-600"
                >
                  Save Interaction
                </button>
                <button
                  type="button"
                  onClick={() => setShowInteractionForm(false)}
                  className="bg-gray-300 text-gray-700 px-6 py-2 rounded hover:bg-gray-400"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default CustomerDetail;
