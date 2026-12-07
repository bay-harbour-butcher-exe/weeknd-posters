/* =====================================
   WEEKND POSTERS - CATALOGUE + ORDERING
===================================== */

// Change this one number when you are ready to use another WhatsApp account.
// Use country code + number, without +, spaces or dashes.
const WHATSAPP_NUMBER = "919843881370";

const SIZE_PRICES = {
  A4: 50,
  A3: 30,
  A6: 20,
  Polaroid: 15,
};

const CUSTOMIZATION_PRICE = 15;

// Add new posters here. Each poster can appear in multiple sizes.
// Replace sample image URLs with images that the shop owns or has permission to print.
const posters = [
  {
    id: 1,
    name: "Michael Corleone",
    subtitle: "The Godfather",
    genre: "Cinema",
    image:
      "https://imagerenderer.com/images/rendered/default/poster/6/8/break/images/artworkimages/medium/3/al-pacino-the-godfather-bo-kev.jpg",
    description: "A timeless cinema classic featuring Michael Corleone.",
    sizes: ["A4", "A3", "A6", "Polaroid"],
  },
  {
    id: 2,
    name: "Your Name",
    subtitle: "Anime Collection",
    genre: "Anime",
    image:
      "https://storage.moegirl.org.cn/moegirl/commons/9/9d/%E4%BD%A0%E7%9A%84%E5%90%8D%E5%AD%97.cover.jpg",
    description: "A beautiful anime-inspired poster.",
    sizes: ["A4", "A3", "A6", "Polaroid"],
  },
  {
    id: 3,
    name: "Dream Machines",
    subtitle: "Automotive",
    genre: "Cars",
    image:
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1000&q=90",
    description: "For people who love iconic cars and design.",
    sizes: ["A4", "A3", "A6"],
  },
  {
    id: 4,
    name: "Superbike Spirit",
    subtitle: "Motorcycles",
    genre: "Bikes",
    image:
      "https://images.squarespace-cdn.com/content/v1/57421e7040261db902b7d3af/1546830777965-9Q8AK6B2R5R2UOZK8UYI/AZB_9517.jpg",
    description: "A poster for two-wheel passion.",
    sizes: ["A4", "A3", "Polaroid"],
  },
  {
    id: 5,
    name: "Into the Wild",
    subtitle: "Nature Collection",
    genre: "Nature",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1000&q=90",
    description: "Bring the outdoors into your space.",
    sizes: ["A4", "A3", "A6", "Polaroid"],
  },
  {
    id: 6,
    name: "Wild Beauty",
    subtitle: "Animal Collection",
    genre: "Animals",
    image:
      "https://images.unsplash.com/photo-1549366021-9f761d450615?w=1000&q=90",
    description: "Wildlife-inspired wall art.",
    sizes: ["A4", "A6", "Polaroid"],
  },
  {
    id: 7,
    name: "Gaming Legends",
    subtitle: "Gaming Collection",
    genre: "Gaming",
    image:
      "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=1000&q=90",
    description: "Enter worlds worth remembering.",
    sizes: ["A4", "A3", "A6"],
  },
  {
    id: 8,
    name: "The Icons",
    subtitle: "People Collection",
    genre: "People",
    image: "https://i.cdn.newsbytesapp.com/images/l282_50181782725566.jpg",
    description: "Portraits of artists, actors and legends.",
    sizes: ["A4", "A3", "Polaroid"],
  },
];

let selectedPoster = null;

const $ = (selector) => document.querySelector(selector);

// MOBILE NAVIGATION + NAVBAR
const menuToggle = $("#menuToggle");
const navLinks = $("#navLinks");

menuToggle.addEventListener("click", () => {
  menuToggle.classList.toggle("open");
  navLinks.classList.toggle("open");
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.classList.remove("open");
    navLinks.classList.remove("open");
  });
});

window.addEventListener(
  "scroll",
  () => {
    $("#navbar").classList.toggle("scrolled", window.scrollY > 50);
  },
  { passive: true },
);

const pinterestSearchTerms = {
  Cinema: "cinematic movie art poster",
  Anime: "anime aesthetic poster art",
  Cars: "car automotive poster art",
  Bikes: "motorcycle superbike poster art",
  Nature: "nature landscape art poster",
  Animals: "wildlife animal art poster",
  Gaming: "gaming video game art poster",
  People: "celebrity portrait pop art poster",
  "Tamil Inspired": "Tamil cinema culture art poster",
};

document.querySelectorAll(".genre-card").forEach((button) => {
  button.addEventListener("click", () => {
    const genre = button.dataset.genre;
    const query = pinterestSearchTerms[genre] || `${genre} poster art`;

    const pinterestUrl = `https://www.pinterest.com/search/pins/?q=${encodeURIComponent(query)}`;

    sessionStorage.setItem("weekndReturnToPinterestOrder", "yes");

    window.open(pinterestUrl, "_blank", "noopener,noreferrer");
  });
});

// SCROLL TO PINTEREST ORDER WHEN USER RETURNS
document.addEventListener("visibilitychange", () => {
  if (
    document.visibilityState === "visible" &&
    sessionStorage.getItem("weekndReturnToPinterestOrder") === "yes"
  ) {
    sessionStorage.removeItem("weekndReturnToPinterestOrder");

    setTimeout(() => {
      document.querySelector("#pinterest-order")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 250);
  }
});

function openProductModal(posterId) {
  selectedPoster = posters.find((poster) => poster.id === posterId);
  if (!selectedPoster) return;

  $("#modalImage").src = selectedPoster.image;
  $("#modalImage").alt = selectedPoster.name;
  $("#modalTitle").textContent = selectedPoster.name;
  $("#modalGenre").textContent =
    `${selectedPoster.genre.toUpperCase()} / POSTER DETAILS`;
  $("#modalDescription").textContent = selectedPoster.description;

  const sizeSelect = $("#posterSize");
  sizeSelect.innerHTML = selectedPoster.sizes
    .map(
      (size) =>
        `<option value="${size}">${size} - ₹${SIZE_PRICES[size]}</option>`,
    )
    .join("");

  $("#posterQuantity").value = 1;
  $("#customizePoster").checked = false;
  $("#customText").value = "";
  $("#customImage").value = "";
  $("#personalizeFields").hidden = true;
  updateEstimatedTotal();

  $("#productModal").classList.add("show");
  $("#productModal").setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeProductModal() {
  $("#productModal").classList.remove("show");
  $("#productModal").setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

$("#closeModal").addEventListener("click", closeProductModal);
$("#productModal").addEventListener("click", (event) => {
  if (event.target === $("#productModal")) closeProductModal();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeProductModal();
});

function updateEstimatedTotal() {
  if (!selectedPoster) return;
  const size = $("#posterSize").value;
  const quantity = Math.max(
    1,
    Math.min(50, Number($("#posterQuantity").value) || 1),
  );
  const customization = $("#customizePoster").checked ? CUSTOMIZATION_PRICE : 0;
  const total = (SIZE_PRICES[size] + customization) * quantity;
  $("#estimatedTotal").textContent = `₹${total}`;
}

$("#posterSize").addEventListener("change", updateEstimatedTotal);
$("#posterQuantity").addEventListener("input", updateEstimatedTotal);
$("#customizePoster").addEventListener("change", () => {
  $("#personalizeFields").hidden = !$("#customizePoster").checked;
  updateEstimatedTotal();
});

// WHATSAPP ORDER
$("#addToOrder").addEventListener("click", () => {
  if (!selectedPoster) return;

  const size = $("#posterSize").value;
  const quantity = Math.max(
    1,
    Math.min(50, Number($("#posterQuantity").value) || 1),
  );
  const isCustomized = $("#customizePoster").checked;
  const customText = $("#customText").value.trim();
  const imageFile = $("#customImage").files[0];
  const unitPrice =
    SIZE_PRICES[size] + (isCustomized ? CUSTOMIZATION_PRICE : 0);
  const total = unitPrice * quantity;

  const messageLines = [
    "Hi! I would like to order this poster from WEEKND POSTERS.",
    "",
    `Poster: ${selectedPoster.name}`,
    `Genre: ${selectedPoster.genre}`,
    `Size: ${size}`,
    `Quantity: ${quantity}`,
    `Customization: ${isCustomized ? "Yes (+₹15 per poster)" : "No"}`,
  ];

  if (customText) messageLines.push(`Text to add: ${customText}`);
  if (imageFile)
    messageLines.push(
      `My image file: ${imageFile.name} (I will attach it here in WhatsApp.)`,
    );

  messageLines.push(
    "",
    `Estimated total: ₹${total}`,
    "",
    "Please confirm availability and delivery details.",
  );

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(messageLines.join("\n"))}`;
  window.open(url, "_blank", "noopener,noreferrer");
  closeProductModal();
});

// PINTEREST-INSPIRED ORDER REQUEST
const PINTEREST_SIZE_PRICES = { A4: 50, A3: 30, A6: 20, Polaroid: 15 };

$("#pinterestOrderForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const pinUrl = $("#pinterestPinUrl").value.trim();
  const size = $("#pinterestSize").value;
  const quantity = Math.max(
    1,
    Math.min(50, Number($("#pinterestQuantity").value) || 1),
  );
  const notes = $("#pinterestNotes").value.trim();
  if (!/^https?:\/\//i.test(pinUrl)) {
    alert("Please enter a valid Pinterest link.");
    return;
  }
  const total = PINTEREST_SIZE_PRICES[size] * quantity;
  const lines = [
    "Hi! I found a poster on Pinterest and would like to request a print from WEEKND POSTERS.",
    "",
    `Pinterest Pin: ${pinUrl}`,
    `Size: ${size}`,
    `Quantity: ${quantity}`,
    ...(notes ? [`Customization / notes: ${notes}`] : []),
    "",
    `Estimated base total: ₹${total}`,
    "Please check the image quality, printing permission and availability, then confirm the final price.",
  ];
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
});

// CREATE YOUR OWN POSTER ORDER
$("#ownPosterOrderForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const size = $("#ownPosterSize").value;
  const quantity = Math.max(
    1,
    Math.min(50, Number($("#ownPosterQuantity").value) || 1),
  );
  const notes = $("#ownPosterNotes").value.trim();
  const total = PINTEREST_SIZE_PRICES[size] * quantity;
  const lines = [
    "Hi! I would like to create my own poster from WEEKND POSTERS.",
    "",
    `Print size: ${size}`,
    `Quantity: ${quantity}`,
    ...(notes ? [`Customization / notes: ${notes}`] : []),
    "",
    `Estimated total: ₹${total}`,
    "I will attach my required image in this WhatsApp chat before sending.",
    "Please confirm the image quality and final order details.",
  ];
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
});

// SCROLL REVEAL
const revealElements = document.querySelectorAll(
  ".intro, .section-heading, .genre-card, .size-card, .catalogue-card, .customize-content, .customize-art",
);
const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.08 },
);

function observeRevealElements() {
  document
    .querySelectorAll(
      ".intro, .section-heading, .genre-card, .size-card, .catalogue-card, .customize-content, .customize-art",
    )
    .forEach((element) => {
      if (!element.classList.contains("reveal")) {
        element.classList.add("reveal");
        revealObserver.observe(element);
      }
    });
}

observeRevealElements();
