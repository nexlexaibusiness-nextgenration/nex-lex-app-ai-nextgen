// src/pages/Documents.jsx
import React, { useState, useEffect } from 'react';
import { db, auth, storage } from '../firebase/firebaseConfig';
import { ref, uploadBytesResumable, getDownloadURL, deleteObject } from 'firebase/storage';
import {
  collection,
  addDoc,
  query,
  onSnapshot,
  doc,
  deleteDoc,
  serverTimestamp,
  orderBy
} from 'firebase/firestore';
import { Upload, Download, Trash2, XCircle, FileText } from 'lucide-react';

// --- NEW: Constants for your secure path ---
const appId = "NEXISLEXIS_AI";
const documentsCollectionName = "documentMetadata";

// --- NEW: Helper function to get the correct collection reference ---
const getUserDocumentsCollectionRef = (userId) => {
  return collection(db, 'artifacts', appId, 'users', userId, documentsCollectionName);
};

function Documents() {
  const [files, setFiles] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [message, setMessage] = useState('');
  const [showUploadForm, setShowUploadForm] = useState(false);

  const user = auth.currentUser;

  // Fetch files metadata from Firestore in real-time
  useEffect(() => {
    if (!user) return;

    const q = query(
      getUserDocumentsCollectionRef(user.uid), // <-- CORRECTED: Use the helper function here
      orderBy('uploadedAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const fetchedFiles = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setFiles(fetchedFiles);
    }, (error) => {
      console.error("Error fetching document metadata:", error);
      setMessage(`Error loading documents: ${error.message}`);
    });

    return () => unsubscribe();
  }, [user]);

  const handleFileChange = (e) => {
    if (e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    } else {
      setSelectedFile(null);
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    setMessage('');
    if (!user) {
      setMessage('You must be logged in to upload files.');
      return;
    }
    if (!selectedFile) {
      setMessage('Please select a file to upload.');
      return;
    }

    // --- NEW: Corrected file path for Cloud Storage to align with security rules
    const filePath = `artifacts/${appId}/users/${user.uid}/${selectedFile.name}`;
    const fileRef = ref(storage, filePath);
    const uploadTask = uploadBytesResumable(fileRef, selectedFile);

    uploadTask.on(
      'state_changed',
      (snapshot) => {
        const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
        setUploadProgress(progress);
      },
      (error) => {
        console.error("Upload failed:", error);
        setMessage(`Upload failed: ${error.message}`);
        setUploadProgress(0);
      },
      async () => {
        try {
          const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
          // --- CORRECTED: Use the helper function here
          await addDoc(getUserDocumentsCollectionRef(user.uid), {
            userId: user.uid,
            fileName: selectedFile.name,
            fileType: selectedFile.type,
            fileSize: selectedFile.size,
            downloadURL: downloadURL,
            uploadedAt: serverTimestamp(),
            filePath: filePath,
          });
          setMessage('File uploaded successfully!');
          setSelectedFile(null);
          setUploadProgress(0);
          setShowUploadForm(false);
        } catch (error) {
          console.error("Error saving file metadata:", error);
          setMessage(`Error saving file metadata: ${error.message}`);
        }
      }
    );
  };

  const handleDeleteFile = async (fileId, filePath, fileName) => {
    if (window.confirm(`Are you sure you want to delete "${fileName}"?`)) {
      setMessage('');
      try {
        // Delete from Cloud Storage
        const fileRef = ref(storage, filePath);
        await deleteObject(fileRef);

        // --- CORRECTED: Use the helper function and doc() with the ID
        await deleteDoc(doc(getUserDocumentsCollectionRef(auth.currentUser.uid), fileId));

        setMessage('File deleted successfully!');
      } catch (error) {
        console.error("Error deleting file:", error);
        setMessage(`Error deleting file: ${error.message}`);
      }
    }
  };

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen themed-bg-page themed-text-primary">
        Please log in to view your documents.
      </div>
    );
  }

  return (
    <div className="p-6 themed-bg-page themed-text-primary min-h-screen pt-20">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6 text-center">Document Management</h1>

        {message && (
          <div className={`p-3 mb-4 rounded-md text-center ${message.includes('Error') ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
            {message}
          </div>
        )}

        <div className="flex justify-end mb-4">
          <button
            onClick={() => setShowUploadForm(!showUploadForm)}
            className="themed-bg-primary text-white px-4 py-2 rounded-md hover:themed-bg-primary-dark flex items-center shadow-md"
          >
            <Upload size={20} className="mr-2" />
            {showUploadForm ? 'Close Upload' : 'Upload New Document'}
          </button>
        </div>

        {showUploadForm && (
          <div className="themed-bg-surface p-6 rounded-lg shadow-lg mb-8 relative">
            <h2 className="text-2xl font-semibold mb-4 themed-text-primary">Upload Document</h2>
            <button
              onClick={() => setShowUploadForm(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
            >
              <XCircle size={24} />
            </button>
            <form onSubmit={handleUpload}>
              <input
                type="file"
                onChange={handleFileChange}
                className="block w-full text-sm themed-text-secondary file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
              />
              {selectedFile && (
                <p className="text-sm themed-text-secondary mt-2">Selected: {selectedFile.name}</p>
              )}
              {uploadProgress > 0 && uploadProgress < 100 && (
                <div className="w-full bg-gray-200 rounded-full h-2.5 mt-4 themed-progress-bg">
                  <div
                    className="bg-blue-600 h-2.5 rounded-full themed-progress-bar"
                    style={{ width: `${uploadProgress}%` }}
                  ></div>
                </div>
              )}
              <button
                type="submit"
                disabled={!selectedFile || uploadProgress > 0}
                className="mt-6 w-full themed-bg-primary text-white px-4 py-2 rounded-md hover:themed-bg-primary-dark shadow-md"
              >
                Upload File
              </button>
            </form>
          </div>
        )}

        {files.length === 0 ? (
          <p className="text-center themed-text-secondary">No documents yet. Upload one to get started!</p>
        ) : (
          <div className="overflow-x-auto themed-bg-surface rounded-lg shadow-lg">
            <table className="min-w-full divide-y divide-gray-200 themed-table-border">
              <thead className="themed-table-header-bg">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider themed-table-header-text">File Name</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider themed-table-header-text">Type</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider themed-table-header-text">Size</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider themed-table-header-text">Uploaded At</th>
                  <th scope="col" className="relative px-6 py-3">
                    <span className="sr-only">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 themed-table-body-divider">
                {files.map((file) => (
                  <tr key={file.id} className="themed-table-row-bg">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium themed-text-primary">
                      <FileText size={16} className="inline mr-2 text-gray-400" />
                      {file.fileName}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm themed-text-secondary">{file.fileType || 'N/A'}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm themed-text-secondary">
                      {(file.fileSize / 1024 / 1024).toFixed(2)} MB
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm themed-text-secondary">
                      {file.uploadedAt ? file.uploadedAt.toDate().toLocaleDateString() : 'N/A'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
                      <a
                        href={file.downloadURL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:text-blue-900 themed-link-primary hover:themed-link-primary-dark"
                        title="Download File"
                      >
                        <Download size={18} />
                      </a>
                      <button
                        onClick={() => handleDeleteFile(file.id, file.filePath, file.fileName)}
                        className="text-red-600 hover:text-red-900"
                        title="Delete File"
                      >
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default Documents;
