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
