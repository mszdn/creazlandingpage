// Global variables for form state & generated message
let generatedWAMessage = "";
let whatsappNumber = "6281567939441"; // Nombor WA Resmi CreaZ

// 1. Mobile Menu Toggle
const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const mobileMenu = document.getElementById("mobile-menu");
const mobileLinks = document.querySelectorAll(".mobile-link");

mobileMenuBtn.addEventListener("click", () => {
  mobileMenu.classList.toggle("hidden");
});
openPortfolioModal
mobileLinks.forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.classList.add("hidden");
  });
});

// 2. Pricing Filter Functionality
const pricingBtns = document.querySelectorAll("#pricing-filter .pricing-btn");
const pricingCards = document.querySelectorAll(".pricing-card");

pricingBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    pricingBtns.forEach((b) => {
      b.classList.remove("bg-limeaccent", "text-darkbg", "shadow-md");
      b.classList.add("glass-card", "text-gray-300");
    });
    btn.classList.add("bg-limeaccent", "text-darkbg", "shadow-md");
    btn.classList.remove("glass-card", "text-gray-300");

    const cat = btn.getAttribute("data-category");
    pricingCards.forEach((card) => {
      if (cat === "all" || card.getAttribute("data-category") === cat) {
        card.style.display = "flex";
      } else {
        card.style.display = "none";
      }
    });
  });
});

// 3. Portfolio Tab Filter
const portBtns = document.querySelectorAll("#portfolio-filter .port-btn");
const portItems = document.querySelectorAll("#portfolio-grid .port-item");

portBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    portBtns.forEach((b) => {
      b.classList.remove("bg-limeaccent", "text-darkbg");
      b.classList.add("glass-card", "text-gray-300");
    });
    btn.classList.add("bg-limeaccent", "text-darkbg");
    btn.classList.remove("glass-card", "text-gray-300");

    const tab = btn.getAttribute("data-tab");
    portItems.forEach((item) => {
      if (tab === "all" || item.getAttribute("data-cat") === tab) {
        item.style.display = "block";
      } else {
        item.style.display = "none";
      }
    });
  });
});

// 4. Select Package from Price Cards
function selectPackage(packageName, priceRange) {
  const selectElem = document.getElementById("form-package");
  for (let i = 0; i < selectElem.options.length; i++) {
    if (selectElem.options[i].value === packageName) {
      selectElem.selectedIndex = i;
      break;
    }
  }
  updatePriceEstimate();

  // Scroll smoothly to order form
  const formSection = document.getElementById("pemesanan");
  formSection.scrollIntoView({ behavior: "smooth" });
}

// 5. Realtime Price Estimator Display
function updatePriceEstimate() {
  const selectElem = document.getElementById("form-package");
  const selectedOption = selectElem.options[selectElem.selectedIndex];
  const priceDisplayBox = document.getElementById("price-display-box");
  const priceDisplayText = document.getElementById("price-display-text");

  if (selectedOption && selectedOption.value !== "") {
    const price = selectedOption.getAttribute("data-price");
    priceDisplayText.textContent = price;
    priceDisplayBox.classList.remove("hidden");
  } else {
    priceDisplayBox.classList.add("hidden");
  }
}

// 6. Portfolio Modal Functions
function openPortfolioModal(title, category, imgUrl, description) {
  const imageWrapper = document.getElementById("modal-image-wrapper");
  const video = document.getElementById("modal-video");
  video.src = "";
  video.classList.add("hidden");
  imageWrapper.classList.remove("hidden");

  document.getElementById("modal-title").textContent = title;
  document.getElementById("modal-category").textContent = category;
  document.getElementById("modal-img").src = imgUrl;
  document.getElementById("modal-desc").textContent = description;

  const modal = document.getElementById("portfolio-modal");
  modal.classList.remove("hidden");
}

function openTikTokPortfolioModal(title, category, videoId, description) {
  const imageWrapper = document.getElementById("modal-image-wrapper");
  const video = document.getElementById("modal-video");
  imageWrapper.classList.add("hidden");
  video.classList.remove("hidden");
  video.src = `https://www.tiktok.com/player/v1/${videoId}?controls=1&description=0&autoplay=1&muted=1`;

  document.getElementById("modal-title").textContent = title;
  document.getElementById("modal-category").textContent = category;
  document.getElementById("modal-desc").textContent = description;

  document.getElementById("portfolio-modal").classList.remove("hidden");
}

function closePortfolioModal() {
  document.getElementById("portfolio-modal").classList.add("hidden");
  const video = document.getElementById("modal-video");
  video.src = "";
  video.classList.add("hidden");
  document.getElementById("modal-image-wrapper").classList.remove("hidden");
}

// 7. Form Handler & Submit Modal
function handleFormSubmit(event) {
  event.preventDefault();

  const name = document.getElementById("form-name").value;
  const instansi = document.getElementById("form-instansi").value;
  const whatsapp = document.getElementById("form-whatsapp").value;
  const date = document.getElementById("form-date").value;
  const packageVal = document.getElementById("form-package").value;
  const notes = document.getElementById("form-notes").value || "-";

  const selectElem = document.getElementById("form-package");
  const priceVal =
    selectElem.options[selectElem.selectedIndex].getAttribute("data-price");

  // Format message for WhatsApp
  generatedWAMessage =
    `Halo CreaZ (Creative Gen-Z UNNES)! Saya ingin melakukan reservasi jasa kreatif:\n\n` +
    `📌 *Nama:* ${name}\n` +
    `🏢 *Instansi/UMKM:* ${instansi}\n` +
    `📱 *WhatsApp:* ${whatsapp}\n` +
    `📅 *Tanggal Event:* ${date}\n` +
    `📦 *Paket Layanan:* ${packageVal} (${priceVal})\n` +
    `📝 *Catatan/Konsep:* ${notes}\n\n` +
    `Mohon informasi ketersediaan slot dan klaim promo peluncuran. Terima kasih!`;

  // Display in modal summary
  const summaryBox = document.getElementById("modal-summary-box");
  summaryBox.innerHTML = `
          <p><strong>Nama:</strong> ${name}</p>
          <p><strong>Instansi:</strong> ${instansi}</p>
          <p><strong>Tanggal:</strong> ${date}</p>
          <p><strong>Paket:</strong> ${packageVal}</p>
          <p class="text-limeaccent font-bold mt-1"><strong>Estimasi:</strong> ${priceVal}</p>
      `;

  document.getElementById("order-modal").classList.remove("hidden");
}

function closeOrderModal() {
  document.getElementById("order-modal").classList.add("hidden");
}

function sendToWhatsApp() {
  const encodedMsg = encodeURIComponent(generatedWAMessage);
  window.open(`https://wa.me/${whatsappNumber}?text=${encodedMsg}`, "_blank");
}

function copyOrderMessage() {
  const tempInput = document.createElement("textarea");
  tempInput.value = generatedWAMessage;
  document.body.appendChild(tempInput);
  tempInput.select();
  document.execCommand("copy");
  document.body.removeChild(tempInput);
  alert("Teks pemesanan telah disalin ke clipboard!");
}

// 8. FAQ Accordion Toggle
function toggleFaq(buttonElem) {
  const content = buttonElem.nextElementSibling;
  const icon = buttonElem.querySelector("i");

  if (content.classList.contains("hidden")) {
    content.classList.remove("hidden");
    icon.classList.add("rotate-180");
  } else {
    content.classList.add("hidden");
    icon.classList.remove("rotate-180");
  }
}
