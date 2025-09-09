import React, { useState, useEffect } from 'react';
import { 
  collection, 
  addDoc, 
  query, 
  where, 
  onSnapshot,
  doc, // Add 'doc' for deleting
  deleteDoc // Add 'deleteDoc'
} from 'firebase/firestore';
import { db, auth } from "@firebaseConfig";


// --- New constants for your secure path ---
const appId = "NEXISLEXIS_AI"; 
const contactsCollectionName = "contacts";

// --- New helper function to get the correct collection reference ---
const getUserContactsCollectionRef = (userId) => {
  return collection(db, 'artifacts', appId, 'users', userId, contactsCollectionName);
};


// --- Your CRM Component ---
const CRM = () => {
  // State to hold the list of contacts fetched from Firestore
  const [contacts, setContacts] = useState([]);
  // State to manage the form input for a new contact
  const [newContactForm, setNewContactForm] = useState({ 
    name: '', 
    businessName: '', // NEW FIELD
    zipCode: '', // NEW FIELD
    email: '', 
    phoneNumber: '' 
  });
  // State to manage loading and error messages
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  // --- useEffect to Fetch Contacts (Handles Real-time Updates) ---
  useEffect(() => {
    const user = auth.currentUser;

    if (!user) {
      setContacts([]);
      setLoading(false);
      setError("Please log in to view contacts.");
      return;
    }

    const userId = user.uid;

    // Use our new helper function to create the query
    const q = query(
      getUserContactsCollectionRef(userId)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const contactsList = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setContacts(contactsList);
      setLoading(false);
      setError(null);
      console.log("Successfully fetched user's contacts.");
    }, (err) => {
      console.error("Error fetching contacts:", err);
      setError("Failed to load contacts: " + err.message);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [auth.currentUser]); 

  // --- Handle Form Input Changes ---
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewContactForm(prevForm => ({
      ...prevForm,
      [name]: value
    }));
  };

  // --- Handle Adding a New Contact ---
  const handleAddContact = async (e) => {
    e.preventDefault();
    const user = auth.currentUser;

    if (!user) {
      setError("Please log in to add contacts.");
      setSuccessMessage(null);
      return;
    }

    if (!newContactForm.name || !newContactForm.email) {
      setError("Name and Email are required.");
      setSuccessMessage(null);
      return;
    }

    setLoading(true);
    setError(null);
    setSuccessMessage(null);

    try {
      const contactToAdd = {
        ...newContactForm,
        userId: user.uid,
        createdAt: new Date()
      };

      await addDoc(getUserContactsCollectionRef(user.uid), contactToAdd);
      
      console.log("Contact added successfully!");
      setSuccessMessage("CRM Hub Contact added successfully!");
      setNewContactForm({ name: '', businessName: '', zipCode: '', email: '', phoneNumber: '' });
    } catch (err) {
      console.error("Error adding contact:", err);
      setError("Failed to add contact: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  // --- NEW: Handle Deleting a Contact ---
  const handleDeleteContact = async (contactId) => {
    const user = auth.currentUser;
    if (!user) {
      setError("Please log in to delete contacts.");
      return;
    }

    setLoading(true);
    try {
      // Get a reference to the specific document to delete
      const docRef = doc(getUserContactsCollectionRef(user.uid), contactId);
      await deleteDoc(docRef);
      setSuccessMessage("Contact deleted successfully!");
    } catch (err) {
      console.error("Error deleting contact:", err);
      setError("Failed to delete contact: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  // --- Component Rendering ---
  return (
    <div className="crm-container">
      <h1 className="text-3xl font-bold font-display text-center mb-6">CRM Hub - Contacts</h1>

      {/* --- Display Messages --- */}
      {loading && <p className="text-blue-400 text-center">Loading...</p>}
      {error && <p className="text-red-500 text-center">{error}</p>}
      {successMessage && <p className="text-green-500 text-center">{successMessage}</p>}

      {/* --- Add New Contact Form --- */}
      <form onSubmit={handleAddContact} className="bg-slate-800 p-6 rounded-lg shadow-md mb-8">
        <h2 className="text-xl font-bold mb-4">Add New Contact</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="form-field">
            <label htmlFor="name" className="block text-sm font-medium text-gray-300">Name:</label>
            <input
              type="text"
              id="name"
              name="name"
              value={newContactForm.name}
              onChange={handleInputChange}
              className="mt-1 block w-full rounded-md bg-slate-700 border-transparent text-white px-3 py-2"
              required
            />
          </div>
          <div className="form-field">
            <label htmlFor="businessName" className="block text-sm font-medium text-gray-300">Business Name:</label>
            <input
              type="text"
              id="businessName"
              name="businessName"
              value={newContactForm.businessName}
              onChange={handleInputChange}
              className="mt-1 block w-full rounded-md bg-slate-700 border-transparent text-white px-3 py-2"
            />
          </div>
          <div className="form-field">
            <label htmlFor="zipCode" className="block text-sm font-medium text-gray-300">Zip Code:</label>
            <input
              type="text"
              id="zipCode"
              name="zipCode"
              value={newContactForm.zipCode}
              onChange={handleInputChange}
              className="mt-1 block w-full rounded-md bg-slate-700 border-transparent text-white px-3 py-2"
            />
          </div>
          <div className="form-field">
            <label htmlFor="email" className="block text-sm font-medium text-gray-300">Email:</label>
            <input
              type="email"
              id="email"
              name="email"
              value={newContactForm.email}
              onChange={handleInputChange}
              className="mt-1 block w-full rounded-md bg-slate-700 border-transparent text-white px-3 py-2"
              required
            />
          </div>
          <div className="form-field">
            <label htmlFor="phoneNumber" className="block text-sm font-medium text-gray-300">Phone Number:</label>
            <input
              type="tel"
              id="phoneNumber"
              name="phoneNumber"
              value={newContactForm.phoneNumber}
              onChange={handleInputChange}
              className="mt-1 block w-full rounded-md bg-slate-700 border-transparent text-white px-3 py-2"
            />
          </div>
        </div>
        <button type="submit" disabled={loading} className="w-full bg-cyan-500 text-slate-900 font-bold py-2 px-4 rounded-lg mt-4 hover:bg-cyan-400 transition">
          {loading ? 'Adding...' : 'Add Contact'}
        </button>
      </form>

      {/* --- Contacts List Display --- */}
      <div className="contacts-list">
        <h2 className="text-xl font-bold mb-4">Your Contacts ({contacts.length})</h2>
        {contacts.length === 0 && !loading && !error && (
          <p className="text-center text-gray-400">No contacts found. Add one above!</p>
        )}
        <ul className="space-y-4">
          {contacts.map(contact => (
            <li key={contact.id} className="bg-slate-800 p-4 rounded-lg shadow-sm flex justify-between items-center">
              <div>
                <strong className="block text-lg">{contact.name}</strong>
                <span className="text-sm text-gray-400 block">{contact.businessName}</span>
                <span className="text-sm text-gray-400 block">{contact.email}</span>
                <span className="text-sm text-gray-400 block">{contact.phoneNumber}</span>
              </div>
              <button 
                onClick={() => handleDeleteContact(contact.id)}
                className="bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition"
                title="Delete Contact"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default CRM;

