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
const inputSearch = document.querySelector('.input-search');

const restaurantTitle = document.querySelector('.restaurant-title');
const restaurantRating = document.querySelector('.restaurant-rating');
const restaurantPrice = document.querySelector('.restaurant-price');
const restaurantCategory = document.querySelector('.restaurant-category');

const STORAGE_KEY = 'gloDelivery';

let login = localStorage.getItem(STORAGE_KEY);

/* ---------- Запит до сервера ---------- */
// список ресторанів, отриманий із db/partners.json
let partners = [];

// асинхронна функція запиту: повертає масив даних із .json файлу
const getData = async function (url) {
	const response = await fetch(url);

	if (!response.ok) {
		throw new Error(`Помилка за адресою ${url}, статус помилки ${response.status}`);
	}

	return await response.json();
};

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
// картка ресторану (деструктуризація полів об'єкта в параметрах)
function createCardRestaurant({
	image,
	kitchen,
	name,
	price,
	products,
	stars,
	time_of_delivery: timeOfDelivery,
}) {
	const card = `
		<a class="card card-restaurant" data-products="${products}">
			<img src="${image}" alt="image" class="card-image" />
			<div class="card-text">
				<div class="card-heading">
					<h3 class="card-title">${name}</h3>
					<span class="card-tag tag">${timeOfDelivery}</span>
				</div>
				<div class="card-info">
					<div class="rating">${stars}</div>
					<div class="price">від ${price} ₴</div>
					<div class="category">${kitchen}</div>
				</div>
			</div>
		</a>
	`;

	cardsRestaurants.insertAdjacentHTML('beforeend', card);
}

// картка страви
function createCardGood({ description, id, image, name, price }) {
	const card = document.createElement('div');
	card.className = 'card';
	card.id = id;

	card.insertAdjacentHTML('beforeend', `
		<img src="${image}" alt="image" class="card-image" />
		<div class="card-text">
			<div class="card-heading">
				<h3 class="card-title card-title-reg">${name}</h3>
			</div>
			<div class="card-info">
				<div class="ingredients">${description}</div>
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

// інформація про ресторан біля заголовка меню
function showRestaurantInfo({ name, stars, price, kitchen }) {
	restaurantTitle.textContent = name;
	restaurantRating.textContent = stars;
	restaurantPrice.textContent = `від ${price} ₴`;
	restaurantCategory.textContent = kitchen;
}

/* ---------- Навігація між сторінками ---------- */
// делегування: один обробник на контейнер з картками ресторанів
async function openGoods(event) {
	const restaurant = event.target.closest('.card-restaurant');

	if (!restaurant) return;

	// не авторизований — показуємо вікно авторизації
	if (!login) {
		toggleModalAuth();
		return;
	}

	const products = restaurant.dataset.products;
	const info = partners.find((item) => item.products === products);

	try {
		// запит меню саме того ресторану, на картку якого клікнули
		const goods = await getData(`./db/${products}`);

		// щоразу очищуємо меню і генеруємо картки заново
		cardsMenu.textContent = '';
		goods.forEach(createCardGood);

		if (info) showRestaurantInfo(info);

		containerPromo.classList.add('hide');
		restaurants.classList.add('hide');
		menu.classList.remove('hide');
	} catch (error) {
		console.error(error);
		alert('Не вдалося завантажити меню. Спробуйте пізніше.');
	}
}

/* ---------- Пошук страв ---------- */
let searchTimer = null;

function showSearchError() {
	inputSearch.value = '';
	inputSearch.style.border = '2px solid red';

	clearTimeout(searchTimer);
	searchTimer = setTimeout(() => {
		inputSearch.style.border = '';
	}, 1500);
}

async function searchGoods(text) {
	try {
		const lists = await Promise.all(
			partners.map((partner) => getData(`./db/${partner.products}`))
		);

		const goods = lists
			.flat()
			.filter((item) => item.name.toLowerCase().includes(text));

		cardsMenu.textContent = '';
		goods.forEach(createCardGood);

		if (!goods.length) {
			const empty = document.createElement('p');
			empty.textContent = `Нічого не знайдено за запитом «${inputSearch.value.trim()}»`;
			cardsMenu.insertAdjacentElement('beforeend', empty);
		}

		restaurantTitle.textContent = 'Результати пошуку';
		restaurantRating.textContent = '';
		restaurantPrice.textContent = '';
		restaurantCategory.textContent = '';

		containerPromo.classList.add('hide');
		restaurants.classList.add('hide');
		menu.classList.remove('hide');
	} catch (error) {
		console.error(error);
		alert('Не вдалося виконати пошук. Спробуйте пізніше.');
	}
}

inputSearch.addEventListener('keydown', function (event) {
	if (event.key !== 'Enter') return;

	// toLowerCase() — пошук не залежить від регістру
	const value = inputSearch.value.trim().toLowerCase();

	// порожній рядок або самі пробіли
	if (!value) {
		showSearchError();
		return;
	}

	inputSearch.style.border = '';
	searchGoods(value);
});

async function init() {
	checkAuth();

	try {
		partners = await getData('./db/partners.json');
		partners.forEach(createCardRestaurant);
	} catch (error) {
		console.error(error);
	}

	cardsRestaurants.addEventListener('click', openGoods);

	logo.addEventListener('click', function () {
		containerPromo.classList.remove('hide');
		restaurants.classList.remove('hide');
		menu.classList.add('hide');
		inputSearch.value = '';
	});
}

init();