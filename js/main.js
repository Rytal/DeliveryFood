'use strict';

/* ---------- Елементи DOM ---------- */
const buttonAuth = document.querySelector('.button-auth');
const buttonOut = document.querySelector('.button-out');
const modalAuth = document.querySelector('.modal-auth');
const closeAuth = document.querySelector('.close-auth');
const logInForm = document.querySelector('#logInForm');
const loginInput = document.querySelector('#login');
const userName = document.querySelector('.user-name');

const logo = document.querySelector('.logo');
const containerPromo = document.querySelector('.container-promo');
const restaurants = document.querySelector('.restaurants');
const menu = document.querySelector('.menu');
const cardsRestaurants = document.querySelector('.cards-restaurants');
const cardsMenu = document.querySelector('.cards-menu');

const restaurantTitle = document.querySelector('.restaurant-title');
const restaurantRating = document.querySelector('.restaurant-rating');
const restaurantPrice = document.querySelector('.restaurant-price');
const restaurantCategory = document.querySelector('.restaurant-category');

const STORAGE_KEY = 'gloDelivery';

let login = localStorage.getItem(STORAGE_KEY);

/* ---------- Дані ---------- */
const restaurantsData = [
	{ name: 'Піца плюс', time: '50 хвилин', rating: '4.5', price: 'від 200 ₴', category: 'Піца', image: 'img/pizza-plus/preview.jpg' },
	{ name: 'Танукі', time: '60 хвилин', rating: '4.5', price: 'від 1 200 ₴', category: 'Суші, роли', image: 'img/tanuki/preview.jpg' },
	{ name: 'FoodBand', time: '40 хвилин', rating: '4.5', price: 'від 150 ₴', category: 'Піца', image: 'img/food-band/preview.jpg' },
	{ name: 'Ikigai', time: '55 хвилин', rating: '4.5', price: 'від 250 ₴', category: 'Піца', image: 'img/palki-skalki/preview.jpg' },
	{ name: 'Пузата хата', time: '75 хвилин', rating: '4.5', price: 'від 300 ₴', category: 'Українські страви', image: 'img/gusi-lebedi/preview.jpg' },
	{ name: 'PizzaBurger', time: '45 хвилин', rating: '4.5', price: 'від 700 ₴', category: 'Піца', image: 'img/pizza-burger/preview.jpg' },
];

const goodsData = [
	{ name: 'Піца Везувій', ingredients: 'Соус томатний, сир «Моцарелла», шинка, пепероні, перець «Халапіньо», соус «Тобаско», томати.', price: 545, image: 'img/pizza-plus/pizza-vesuvius.jpg' },
	{ name: 'Піца Класика', ingredients: 'Соус томатний, сир «Моцарелла», сир «Пармезан», шинка, салями, гриби.', price: 510, image: 'img/pizza-plus/pizza-classic.jpg' },
	{ name: 'Піца Дівчата', ingredients: 'Соус томатний, сир «Моцарелла», шинка, курка, перець болгарський, томати.', price: 450, image: 'img/pizza-plus/pizza-girls.jpg' },
];

/* ---------- Модальне вікно авторизації ---------- */
function toggleModalAuth() {
	modalAuth.classList.toggle('is-open');
	loginInput.style.border = '';

	if (modalAuth.classList.contains('is-open')) {
		disableScroll();
	} else {
		enableScroll();
	}
}

// закриття вікна кліком на підкладку
modalAuth.addEventListener('click', function (event) {
	if (event.target.classList.contains('is-open')) {
		toggleModalAuth();
	}
});

/* ---------- Авторизація ---------- */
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

/* ---------- Генерація карток ---------- */
// картка ресторану
function createCardRestaurant({ name, time, rating, price, category, image }, index) {
	const card = `
		<a class="card card-restaurant" data-index="${index}">
			<img src="${image}" alt="image" class="card-image" />
			<div class="card-text">
				<div class="card-heading">
					<h3 class="card-title">${name}</h3>
					<span class="card-tag tag">${time}</span>
				</div>
				<div class="card-info">
					<div class="rating">${rating}</div>
					<div class="price">${price}</div>
					<div class="category">${category}</div>
				</div>
			</div>
		</a>
	`;

	cardsRestaurants.insertAdjacentHTML('beforeend', card);
}

// картка страви
function createCardGood({ name, ingredients, price, image }) {
	const card = document.createElement('div');
	card.className = 'card';

	card.insertAdjacentHTML('beforeend', `
		<img src="${image}" alt="image" class="card-image" />
		<div class="card-text">
			<div class="card-heading">
				<h3 class="card-title card-title-reg">${name}</h3>
			</div>
			<div class="card-info">
				<div class="ingredients">${ingredients}</div>
			</div>
			<div class="card-buttons">
				<button class="button button-primary button-add-cart">
					<span class="button-card-text">У кошик</span>
					<span class="button-cart-svg"></span>
				</button>
				<strong class="card-price-bold">${price} ₴</strong>
			</div>
		</div>
	`);

	cardsMenu.insertAdjacentElement('beforeend', card);
}

/* ---------- Навігація між сторінками ---------- */
// делегування: один обробник на контейнер з картками ресторанів
function openGoods(event) {
	const restaurant = event.target.closest('.card-restaurant');

	if (!restaurant) return;

	// не авторизований — показуємо вікно авторизації
	if (!login) {
		toggleModalAuth();
		return;
	}

	const data = restaurantsData[restaurant.dataset.index];

	restaurantTitle.textContent = data.name;
	restaurantRating.textContent = data.rating;
	restaurantPrice.textContent = data.price;
	restaurantCategory.textContent = data.category;

	// щоразу очищуємо меню і генеруємо картки заново
	cardsMenu.textContent = '';
	goodsData.forEach(createCardGood);

	containerPromo.classList.add('hide');
	restaurants.classList.add('hide');
	menu.classList.remove('hide');
}

function init() {
	restaurantsData.forEach(createCardRestaurant);

	cardsRestaurants.addEventListener('click', openGoods);

	logo.addEventListener('click', function () {
		containerPromo.classList.remove('hide');
		restaurants.classList.remove('hide');
		menu.classList.add('hide');
	});

	checkAuth();
}

init();