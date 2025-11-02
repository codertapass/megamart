// carousel section
let currentSlide = 0;
const track = document.getElementById("carouselTrack");
const dotsContainer = document.getElementById("carouselDots");
const totalSlides = document.querySelectorAll(".carousel-slide").length;
let autoSlideInterval;

// Create dots
function createDots() {
  for (let i = 0; i < totalSlides; i++) {
    const dot = document.createElement("button");
    dot.classList.add("dot");
    if (i === 0) dot.classList.add("active");
    dot.addEventListener("click", () => goToSlide(i));
    dotsContainer.appendChild(dot);
  }
}

// Update dots
function updateDots() {
  const dots = document.querySelectorAll(".dot");
  dots.forEach((dot, index) => {
    dot.classList.toggle("active", index === currentSlide);
  });
}

// Go to specific slide
function goToSlide(index) {
  currentSlide = index;
  const offset = -currentSlide * 100;
  track.style.transform = `translateX(${offset}%)`;
  updateDots();
  resetAutoSlide();
}

// Next slide
function nextSlide() {
  currentSlide = (currentSlide + 1) % totalSlides;
  goToSlide(currentSlide);
}

// Previous slide
function prevSlide() {
  currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
  goToSlide(currentSlide);
}

// Auto slide
function startAutoSlide() {
  autoSlideInterval = setInterval(nextSlide, 5000);
}

function resetAutoSlide() {
  clearInterval(autoSlideInterval);
  startAutoSlide();
}

// Initialize
createDots();
startAutoSlide();

// Pause on hover
const carousel = document.querySelector(".carousel");
carousel.addEventListener("mouseenter", () => {
  clearInterval(autoSlideInterval);
});
carousel.addEventListener("mouseleave", () => {
  startAutoSlide();
});

// smartphone data for creating dynamic cards
const smartphone = [
  {
    id: 1,
    model: "Galaxy S22 Ultra",
    currentPrice: 32999,
    actualPrice: 74999,
    totalSave: 42000,
    picture: "image/img1.png",
  },
  {
    id: 2,
    model: "Galaxy M13 (4gb | 64gb)",
    currentPrice: 10499,
    actualPrice: 14999,
    totalSave: 4500,
    picture: "image/imgg.png",
  },
  {
    id: 3,
    model: "Galaxy M33 (4gb | 64gb)",
    currentPrice: 16999,
    actualPrice: 24999,
    totalSave: 8000,
    picture: "image/img3.png",
  },
  {
    id: 4,
    model: "Galaxy M53 (4gb | 64gb)",
    currentPrice: 31999,
    actualPrice: 40999,
    totalSave: 9000,
    picture: "image/img4.png",
  },
  {
    id: 5,
    model: "Galaxy S22 (4gb | 64gb)",
    currentPrice: 67999,
    actualPrice: 85999,
    totalSave: 18000,
    picture: "image/imggg.png",
  },
  {
    id: 6,
    model: "Galaxy S22 Ultra",
    currentPrice: 32999,
    actualPrice: 74999,
    totalSave: 42000,
    picture: "image/img1.png",
  },
  {
    id: 7,
    model: "Galaxy M13 (4gb | 64gb)",
    currentPrice: 10499,
    actualPrice: 14999,
    totalSave: 4500,
    picture: "image/imgg.png",
  },
  {
    id: 8,
    model: "Galaxy M33 (4gb | 64gb)",
    currentPrice: 16999,
    actualPrice: 24999,
    totalSave: 8000,
    picture: "image/img3.png",
  },
  {
    id: 9,
    model: "Galaxy M53 (4gb | 64gb)",
    currentPrice: 31999,
    actualPrice: 40999,
    totalSave: 9000,
    picture: "image/img4.png",
  },
  {
    id: 10,
    model: "Galaxy S22 (4gb | 64gb)",
    currentPrice: 67999,
    actualPrice: 85999,
    totalSave: 18000,
    picture: "image/imggg.png",
  },
];

// gettting the div
const box = document.querySelector(".smartphone-card-box");
const cardGrid = smartphone
  .map((mobile) => {
    return `
    <div class="card">
        <div class="img-box">
        <img src="${mobile.picture}" alt="mobile models with price"/>
        </div>
        <div class="text-box">
            <p class="model-name">${mobile.model}</p>
            <div class="price-box">
                  <p class="price">₹${mobile.currentPrice}</p>
                  <p class="price actual">₹${mobile.actualPrice}</p>
                  <hr/>
            </div>
            <p class="saved-price">Save - ₹${mobile.totalSave}</p>
        </div>
    
    </div>
    `;
  })
  .join(" ");

box.innerHTML = cardGrid;
// daily essentials data

const fruits = [
  {
    id: 1,
    fruitImage: "image/first.png",
    category: "Daily Essentials",
    discount: "Upto 50% Off",
  },
  {
    id: 2,
    fruitImage: "image/second.png",
    category: "Vegetables",
    discount: "Upto 50% Off",
  },
  {
    id: 3,
    fruitImage: "image/third.png",
    category: "Fruits",
    discount: "Upto 50% Off",
  },
  {
    id: 4,
    fruitImage: "image/four.png",
    category: "Strawberry",
    discount: "Upto 50% Off",
  },
  {
    id: 5,
    fruitImage: "image/five.png",
    category: "Mangoes",
    discount: "Upto 50% Off",
  },
  {
    id: 6,
    fruitImage: "image/six.png",
    category: "Cherry",
    discount: "Upto 50% Off",
  },
  {
    id: 7,
    fruitImage: "image/first.png",
    category: "Daily Essentials",
    discount: "Upto 50% Off",
  },
  {
    id: 8,
    fruitImage: "image/second.png",
    category: "Vegetables",
    discount: "Upto 50% Off",
  },
  {
    id: 9,
    fruitImage: "image/third.png",
    category: "Fruits",
    discount: "Upto 50% Off",
  },
  {
    id: 10,
    fruitImage: "image/four.png",
    category: "Strawberry",
    discount: "Upto 50% Off",
  },
  {
    id: 11,
    fruitImage: "image/five.png",
    category: "Mangoes",
    discount: "Upto 50% Off",
  },
  {
    id: 12,
    fruitImage: "image/six.png",
    category: "Cherry",
    discount: "Upto 50% Off",
  },
  {
    id: 13,
    fruitImage: "image/first.png",
    category: "Daily Essentials",
    discount: "Upto 50% Off",
  },
  {
    id: 14,
    fruitImage: "image/second.png",
    category: "Vegetables",
    discount: "Upto 50% Off",
  },
  {
    id: 15,
    fruitImage: "image/third.png",
    category: "Fruits",
    discount: "Upto 50% Off",
  },
  {
    id: 16,
    fruitImage: "image/four.png",
    category: "Strawberry",
    discount: "Upto 50% Off",
  },
  {
    id: 17,
    fruitImage: "image/five.png",
    category: "Mangoes",
    discount: "Upto 50% Off",
  },
  {
    id: 18,
    fruitImage: "image/six.png",
    category: "Cherry",
    discount: "Upto 50% Off",
  },
];
// getting the fruits card
const fruitBox = document.querySelector(".fruit-box");
const fruitCard = fruits
  .map((fruit) => {
    return `
    <div class="fruit-card">
       <div class="fruit-img">
            <img src="${fruit.fruitImage}" alt="fruit images"/>
       </div>
       <div class="fruit-text-box">
            <p class="fruit-catagory">${fruit.category}</p>
            <p class="fruit-discount">${fruit.discount}</p>
       </div>
    </div>
    `;
  })
  .join(" ");

fruitBox.innerHTML = fruitCard;
