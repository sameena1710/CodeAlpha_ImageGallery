
const galleryItems = document.querySelectorAll(".gallery-item");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");

const closeBtn = document.getElementById("closeBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

const imageCounter = document.getElementById("imageCounter");
const filterButtons = document.querySelectorAll(".filter-btn");

let visibleImages = [];
let currentIndex = 0;

function updateVisibleImages() {
    visibleImages = Array.from(galleryItems).filter(item => {
        return item.style.display !== "none";
    });
}

function showImage() {
    if (visibleImages.length === 0) return;

    const image = visibleImages[currentIndex].querySelector("img");

    lightboxImg.src = image.src;
    lightboxImg.alt = image.alt;

    imageCounter.textContent =
        (currentIndex + 1) + " / " + visibleImages.length;
}

function openLightbox(index) {
    updateVisibleImages();

    currentIndex = index;
    showImage();

    lightbox.classList.add("show");
}

galleryItems.forEach(item => {
    item.addEventListener("click", () => {
        updateVisibleImages();
        openLightbox(visibleImages.indexOf(item));
    });
});

nextBtn.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % visibleImages.length;
    showImage();
});

prevBtn.addEventListener("click", () => {
    currentIndex =
        (currentIndex - 1 + visibleImages.length) % visibleImages.length;

    showImage();
});

function closeLightbox() {
    lightbox.classList.remove("show");
}

closeBtn.addEventListener("click", closeLightbox);

lightbox.addEventListener("click", event => {
    if (event.target === lightbox) {
        closeLightbox();
    }
});

document.addEventListener("keydown", event => {
    if (!lightbox.classList.contains("show")) return;

    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowRight") nextBtn.click();
    if (event.key === "ArrowLeft") prevBtn.click();
});

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        const category = button.dataset.filter;

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        galleryItems.forEach(item => {
            if (
                category === "all" ||
                item.dataset.category === category
            ) {
                item.style.display = "block";
            } else {
                item.style.display = "none";
            }
        });

        updateVisibleImages();
    });
});

updateVisibleImages();

