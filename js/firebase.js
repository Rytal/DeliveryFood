import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import { getDatabase, ref, push, serverTimestamp } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js';

const firebaseConfig = {
	apiKey: 'AIzaSyApTZoWWOGIQH_mTywV3v9DyFbuAJ9ZzFY',
	authDomain: 'deliveryfood-6b133.firebaseapp.com',
	databaseURL: 'https://deliveryfood-6b133-default-rtdb.europe-west1.firebasedatabase.app/',
	projectId: 'deliveryfood-6b133',
	appId: '1:891677472346:web:12964a3958afd185668a63',
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

window.saveOrder = function (order) {
	return push(ref(db, 'orders'), {
		...order,
		status: 'new',
		createdAt: serverTimestamp(),
	});
};