'use strict';

const buttonAuth = document.querySelector('.button-auth');
const buttonOut = document.querySelector('.button-out');
const modalAuth = document.querySelector('.modal-auth');
const closeAuth = document.querySelector('.close-auth');
const logInForm = document.querySelector('#logInForm');
const loginInput = document.querySelector('#login');
const userName = document.querySelector('.user-name');

const STORAGE_KEY = 'gloDelivery';

let login = localStorage.getItem(STORAGE_KEY);

<<<<<<< HEAD
// функція, яка відкриває/закриває вікно
function toggleModalAuth() {
	modalAuth.classList.toggle('is-open');
	loginInput.style.border = '';

	if (modalAuth.classList.contains('is-open')) {
		disableScroll();
	} else {
		enableScroll();
	}
}

// закриття вікна при кліку на підкладку (область поряд з вікном)
modalAuth.addEventListener('click', function (event) {
	// визначаємо, що користувач клікнув саме на підкладку
	if (event.target.classList.contains('is-open')) {
		toggleModalAuth();
	}
});

=======
function toggleModalAuth() {
	modalAuth.classList.toggle('is-open');
	loginInput.style.border = '';
}

>>>>>>> 0a39e894eea2bba3ce17472a27e2969d68edf097
function authorized() {
	function logOut() {
		login = null;
		localStorage.removeItem(STORAGE_KEY);

		buttonAuth.style.display = '';
		userName.style.display = '';
		userName.textContent = '';
		buttonOut.style.display = '';

		buttonOut.removeEventListener('click', logOut);
		logInForm.reset();
		checkAuth();
	}

	userName.textContent = login;
	userName.style.display = 'inline';
	buttonAuth.style.display = 'none';
	buttonOut.style.display = 'flex';

	buttonOut.addEventListener('click', logOut);
}

function notAuthorized() {
	function logIn(event) {
		event.preventDefault();

		const value = loginInput.value.trim();

		if (!value) {
			loginInput.style.border = '2px solid red';
			loginInput.focus();
			return;
		}

		login = value;
		localStorage.setItem(STORAGE_KEY, login);

		toggleModalAuth();
		buttonAuth.removeEventListener('click', toggleModalAuth);
		closeAuth.removeEventListener('click', toggleModalAuth);
		logInForm.removeEventListener('submit', logIn);
		logInForm.reset();
		checkAuth();
	}

	buttonAuth.style.display = '';
	buttonOut.style.display = 'none';
	userName.style.display = '';

	buttonAuth.addEventListener('click', toggleModalAuth);
	closeAuth.addEventListener('click', toggleModalAuth);
	logInForm.addEventListener('submit', logIn);
}

loginInput.addEventListener('input', () => {
	loginInput.style.border = '';
});

function checkAuth() {
	if (login) {
		authorized();
	} else {
		notAuthorized();
	}
}

<<<<<<< HEAD
checkAuth();
=======
checkAuth();
>>>>>>> 0a39e894eea2bba3ce17472a27e2969d68edf097
