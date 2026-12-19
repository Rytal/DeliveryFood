'use strict';

// Забороняє прокрутку сторінки та запам'ятовує, де був користувач
window.disableScroll = function () {
	// зберігаємо поточну позицію скролу у власну властивість body
	document.body.dbScrollY = window.scrollY;

	document.body.style.cssText = `
		position: fixed;
		top: ${-window.scrollY}px;
		left: 0;
		width: 100%;
		overflow: hidden;
		height: 100vh;
	`;
};

// Вмикає прокрутку та повертає користувача на збережене місце
window.enableScroll = function () {
	document.body.style.cssText = '';
	window.scroll({ top: document.body.dbScrollY });
};
