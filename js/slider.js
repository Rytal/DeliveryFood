'use strict';

if (typeof Swiper !== 'undefined') {
	new Swiper('.container-promo', {
		loop: true,
		speed: 600,

		autoplay: {
			delay: 4000,
			disableOnInteraction: false,
		},

		pagination: {
			el: '.swiper-pagination',
			clickable: true,
		},

		navigation: {
			prevEl: '.swiper-button-prev',
			nextEl: '.swiper-button-next',
		},
	});
}
