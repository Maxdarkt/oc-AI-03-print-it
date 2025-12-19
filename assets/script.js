const slides = [
	{
		id: 0,
		image: "slide1.jpg",
		tagLine: "Impressions tous formats <span>en boutique et en ligne</span>"
	},
	{
		id: 1,
		image: "slide2.jpg",
		tagLine: "Tirages haute définition grand format <span>pour vos bureaux et events</span>"
	},
	{
		id: 2,
		image: "slide3.jpg",
		tagLine: "Grand choix de couleurs <span>de CMJN aux pantones</span>"
	},
	{
		id: 3,
		image: "slide4.png",
		tagLine: "Autocollants <span>avec découpe laser sur mesure</span>"
	}
]

// ========== INIT ========== //

const dotsNode = document.querySelector('.dots');

for (let i = 0; i < slides.length; i++) {
	const dot = document.createElement('span')
	dot.classList.add('dot')
	if(i === 0) {
		dot.classList.add('dot_selected');
	}
	dotsNode.appendChild(dot)
}

const bannerNode = document.getElementById('banner');
const arrowLeft = document.querySelector('.arrow_left');
const arrowRight = document.querySelector('.arrow_right');
const bannerTrackElt = document.querySelector('.banner-img-track');
const bannerTagLineElt = bannerNode.querySelector('p');

for (let i = 0; i < slides.length; i++) {
	const img = document.createElement('img');
	img.classList.add('banner-img');
	img.src = `./assets/images/slideshow/${slides[i].image}`;
	img.alt = `Banner Print-it - Slide ${i + 1}`;
	bannerTrackElt.appendChild(img);
}

let currentSlideIndex = 0;

const changeSlide = (direction) => {
	console.log(direction);
	if(currentSlideIndex + direction < 0) {
		currentSlideIndex = slides.length - 1;
	} else if (currentSlideIndex + direction >= slides.length) {
		currentSlideIndex = 0;
	} else {
		currentSlideIndex += direction;
	}

	const currentSlide = slides[currentSlideIndex];

	bannerTrackElt.style.transform = `translateX(-${currentSlideIndex * 100}%)`;
	bannerTagLineElt.innerHTML = currentSlide.tagLine;

	const dots = document.querySelectorAll('.dot');
	dots.forEach((dot, index) => {
		if(index === currentSlideIndex) {
			dot.classList.add('dot_selected');
		} else {
			dot.classList.remove('dot_selected');
		}
	});
}

arrowLeft.addEventListener('click', () => changeSlide(-1));
arrowRight.addEventListener('click', () => changeSlide(1));



