const batchesGrid = document.getElementById("batchesGrid");
const videosGrid = document.getElementById("videosGrid");
const testimonialsGrid = document.getElementById("testimonialsGrid");

COACHING_BATCHES.forEach(function (b) {
  const card = document.createElement("div");
  card.className = "info-card";
  card.innerHTML =
    "<h3>" + b.name + "</h3>" +
    "<p><strong>Schedule:</strong> " + b.schedule + "</p>" +
    "<p><strong>Mode:</strong> " + b.mode + "</p>" +
    "<p><strong>Fee:</strong> " + b.fee + "</p>";
  batchesGrid.appendChild(card);
});

YOUTUBE_LECTURES.forEach(function (v) {
  const card = document.createElement("div");
  card.className = "video-card";
  card.innerHTML =
    '<iframe src="' + v.embedUrl + '" allowfullscreen loading="lazy"></iframe>' +
    "<h3>" + v.title + "</h3>" +
    "<p>" + v.chapter + "</p>";
  videosGrid.appendChild(card);
});

TESTIMONIALS.forEach(function (t) {
  const card = document.createElement("div");
  card.className = "info-card";
  card.innerHTML =
    '<p>"' + t.quote + '"</p>' +
    '<p style="margin-top:8px;font-weight:600;color:#15803d;">- ' + t.student + "</p>";
  testimonialsGrid.appendChild(card);
});
