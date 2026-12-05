
// Reveal elements when they enter the screen
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

// Observe sections
document.querySelectorAll(
    ".properties, .about, .contact"
).forEach((section) => {
    section.classList.add("reveal");
    observer.observe(section);
});

// Navbar effect while scrolling
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
});

/* PROPERTY DETAILS FUNCTIONALITY */

const propertyData = [
    {
        title: "The Modern Residence",
        location: "Dubai, United Arab Emirates",
        image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1000&q=85",
        images: [
    "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1200&q=85"
],
        tag: "EXCLUSIVE PROPERTY",
        details: ["420 m²", "4 Bedrooms", "3 Bathrooms"],
        price: "€2,450,000",
        description: "A stunning modern residence combining contemporary architecture, elegant interiors and exceptional comfort in one of Dubai's most desirable locations."
    },
    {
        title: "Villa Serenity",
        location: "Marbella, Spain",
        image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=85",
        images: [
    "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85"
],
        tag: "NEW LISTING",
        details: ["350 m²", "3 Bedrooms", "3 Bathrooms"],
        price: "€1,890,000",
        description: "An elegant Mediterranean villa offering refined living spaces, beautiful architecture and a peaceful atmosphere in Marbella."
    },
    {
        title: "The Grand Estate",
        location: "London, United Kingdom",
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85",
        images: [
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85"
],
        tag: "SIGNATURE PROPERTY",
        details: ["560 m²", "5 Bedrooms", "4 Bathrooms"],
        price: "€3,200,000",
        description: "A remarkable architectural residence combining timeless elegance, generous living spaces and sophisticated design."
    }
];

const propertyCards = document.querySelectorAll(".property-card");
const propertyModal = document.getElementById("propertyModal");
const modalClose = document.getElementById("modalClose");

propertyCards.forEach((card, index) => {
    card.style.cursor = "pointer";

    card.addEventListener("click", () => {
        const property = propertyData[index];

        if (!property) return;

       currentPropertyImages = property.images;
showGalleryImage(0);
        document.getElementById("modalTitle").textContent = property.title;
        document.getElementById("modalLocation").textContent = property.location;
        document.getElementById("modalTag").textContent = property.tag;
        document.getElementById("modalDetails").textContent = property.details.join("  |  ");
        document.getElementById("modalPrice").textContent = property.price;
        document.getElementById("modalDescription").textContent = property.description;

        propertyModal.classList.add("active");
        document.body.style.overflow = "hidden";
    });
});

function closePropertyModal() {
    propertyModal.classList.remove("active");
    document.body.style.overflow = "";
}

modalClose.addEventListener("click", closePropertyModal);

propertyModal.addEventListener("click", (event) => {
    if (event.target === propertyModal) {
        closePropertyModal();
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && propertyModal.classList.contains("active")) {
        closePropertyModal();
    }
});

/* PROPERTY IMAGE GALLERY */




function showGalleryImage(index) {
    if (currentPropertyImages.length === 0) return;

    currentImageIndex =
        (index + currentPropertyImages.length) %
        currentPropertyImages.length;

    document.getElementById("modalImage").src =
        currentPropertyImages[currentImageIndex];

    document.getElementById("galleryCounter").textContent =
        String(currentImageIndex + 1).padStart(2, "0") +
        " / " +
        String(currentPropertyImages.length).padStart(2, "0");
        document.getElementById("galleryPrev").addEventListener("click", () => {
    showGalleryImage(currentImageIndex - 1);
});

document.getElementById("galleryNext").addEventListener("click", () => {
    showGalleryImage(currentImageIndex + 1);
});
}

/* PRIVATE VIEWING FORM FUNCTIONALITY */

const viewingModal = document.getElementById("viewingModal");
const viewingClose = document.getElementById("viewingClose");
const viewingForm = document.getElementById("viewingForm");
const modalContact = document.getElementById("modalContact");

modalContact.addEventListener("click", (event) => {
    event.preventDefault();

    document.getElementById("viewingProperty").value =
        document.getElementById("modalTitle").textContent;

    viewingModal.classList.add("active");
});

viewingClose.addEventListener("click", () => {
    viewingModal.classList.remove("active");
});

viewingModal.addEventListener("click", (event) => {
    if (event.target === viewingModal) {
        viewingModal.classList.remove("active");
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        viewingModal.classList.remove("active");
    }
});
