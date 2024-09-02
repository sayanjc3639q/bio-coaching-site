const batchesGrid = document.getElementById("batchesGrid");
const videosGrid = document.getElementById("videosGrid");
const testimonialsGrid = document.getElementById("testimonialsGrid");

COACHING_BATCHES.forEach(function (b) {
  const card = document.createElement("article");
  card.className = "wp-post-card";
  card.innerHTML =
    '<img src="' + b.image + '" alt="' + b.name + '" class="wp-post-img">' +
    '<div class="wp-post-body">' +
    '<div class="wp-post-meta">' + b.meta + "</div>" +
    "<h3>" + b.name + "</h3>" +
    '<p class="wp-post-desc">' + b.description + "</p>" +
    "<p><strong>Schedule:</strong> " + b.schedule + "</p>" +
    "<p><strong>Mode:</strong> " + b.mode + "</p>" +
    "<p><strong>Fee:</strong> " + b.fee + "</p>" +
    '<button class="btn primary" style="margin-top:12px;" onclick="selectBatch(\'' + b.name + '\')">Inquire Now</button>' +
    "</div>";
  batchesGrid.appendChild(card);
});

YOUTUBE_LECTURES.forEach(function (v) {
  const card = document.createElement("div");
  card.className = "video-card";
  card.innerHTML =
    '<iframe src="' + v.embedUrl + '" allowfullscreen loading="lazy"></iframe>' +
    "<h3>" + v.title + "</h3>" +
    '<p class="video-chapter">' + v.chapter + "</p>" +
    "<p>" + v.description + "</p>";
  videosGrid.appendChild(card);
});

TESTIMONIALS.forEach(function (t) {
  const card = document.createElement("div");
  card.className = "info-card";
  card.innerHTML =
    '<p>"' + t.quote + '"</p>' +
    '<p style="margin-top:10px;font-weight:700;color:var(--primary-dark);">- ' + t.student + "</p>";
  testimonialsGrid.appendChild(card);
});

const whatsappBtn = document.getElementById("whatsappBtn");
const WHATSAPP_NUMBER = "919830011223";

function openWhatsAppInquiry() {
  const name = document.getElementById("studentName").value.trim() || "Student";
  const batch = document.getElementById("batchSelect").value;
  const msg = document.getElementById("studentMsg").value.trim();
  const text =
    "Hello Ma'am, I am " + name + ". I want to inquire about " + batch + " at PHOENIX" +
    (msg ? ". Note: " + msg : ".");
  const url = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(text);
  window.open(url, "_blank");
}

whatsappBtn.addEventListener("click", openWhatsAppInquiry);

const inquiryForm = document.getElementById("inquiryForm");
const formStatus = document.getElementById("formStatus");

inquiryForm.addEventListener("submit", function (e) {
  e.preventDefault();
  const formData = new FormData(inquiryForm);
  fetch("/", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams(formData).toString()
  })
    .then(function () {
      formStatus.innerText = "Thank you! Your inquiry has been submitted to PHOENIX.";
      inquiryForm.reset();
    })
    .catch(function () {
      formStatus.innerText = "Could not submit form locally — use Chat on WhatsApp!";
    });
});

function selectBatch(batchName) {
  document.getElementById("batchSelect").value = batchName;
  document.getElementById("inquiry").scrollIntoView({ behavior: "smooth" });
}
