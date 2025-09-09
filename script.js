// Add the Firebase SDKs via CDN.
// This is typically done in your HTML file's <head> section using <script src="...">
// but for demonstration within a single JS file for simplicity, we'll imagine they are loaded.
// In a real web app, you'd link these in index.html like this:
/*
<script type="module">
    import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.X.X/firebase-app.js';
    import { getFirestore, collection, getDocs } from 'https://www.gstatic.com/firebasejs/10.X.X/firebase-firestore.js';
    // ... and so on for other services
</script>
*/

// For the sake of making this script.js runnable directly in a browser linked via <script type="module">
// we need the full CDN path for the imports.
// Replace '10.X.X' with the actual version you want to use, e.g., '10.8.0'
// You can find the latest versions on the Firebase documentation or npm.
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js';
import { getFirestore, collection, getDocs } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js';

// *** NEW IMPORT FOR APP CHECK ***
import { initializeAppCheck, ReCaptchaEnterpriseProvider } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-app-check.js';
// Make sure the version number (e.g., 10.8.0) matches your other Firebase SDK imports!

// TODO: Replace the following with your app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB8Si59O4FprOMtxsyNDwFQu1s5roFASWI",
  authDomain: "nexis-lexis-ai-business-app.firebaseapp.com",
  projectId: "nexis-lexis-ai-business-app",
  storageBucket: "nexis-lexis-ai-business-app.firebasestorage.app",
  messagingSenderId: "881015098096",
  appId: "1:881015098096:web:888e4ed0567d6f71019035",
  measurementId: "G-Z8EQH4ZL3Z"
};

const app = initializeApp(firebaseConfig);

// *** NEW CODE FOR APP CHECK (ADD THIS SECTION) ***

// Define your reCAPTCHA Enterprise Site Key here.
// IMPORTANT: Replace "YOUR_RECAPTCHA_ENTERPRISE_SITE_KEY_HERE" with the actual Key ID
// you got from the Google Cloud Console (it usually starts with "6L" or "6p").
// This is the key you added in the Firebase Console -> App Check -> Your Web App's settings.
const RECAPTCHA_ENTERPRISE_SITE_KEY = "6LfY4psrAAAAAOndn7Oq_r0_knVhsOdlnuEnMjlI"; // <--- UPDATE THIS!

// For local development, we need to generate a debug token.
// This line MUST be commented out or removed when deploying to production!
self.FIREBASE_APPCHECK_DEBUG_TOKEN = true;

// Initialize App Check for your app
const appCheck = initializeAppCheck(app, {
  // Use the ReCaptchaEnterpriseProvider with your specific site key
  provider: new ReCaptchaEnterpriseProvider(RECAPTCHA_ENTERPRISE_SITE_KEY),
  isTokenAutoRefreshEnabled: true // Keep the token fresh in the background
});

// *** END NEW CODE FOR APP CHECK ***


const db = getFirestore(app);

// Get a list of cities from your database
async function getCities(db) {
  const citiesCol = collection(db, 'cities');
  const citySnapshot = await getDocs(citiesCol);
  const cityList = citySnapshot.docs.map(doc => doc.data());
  return cityList;
}

// Example of how to call getCities and log the result
async function displayCities() {
    console.log("Attempting to fetch cities from Firestore...");
    try {
        const cities = await getCities(db);
        console.log("Cities fetched:", cities);
    } catch (error) {
        console.error("Error fetching cities:", error);
    }
}

// Call the function when the page loads
displayCities();
