const picsDiv = document.getElementById("pics");
const favouritesDiv = document.getElementById("favorites");
const actionsList = document.getElementById("actions");
let selectionCount = 0;
const totalImages = picsDiv.querySelectorAll("img").length;
const counter = document.createElement("p");
counter.id = "counter";
document.body.appendChild(counter);
function updateCounter() {
  const remaining = totalImages - selectionCount;
  counter.textContent = `Remaining images: ${remaining}`;
}
function logAction(text) {
  const li = document.createElement("li");
  li.textContent = text;
  actionsList.appendChild(li);
}
function selectImage(event) {
  const img = event.target;
  if (img.dataset.selected === "true") return;
  selectionCount++;
  img.dataset.selected = "true";
  img.style.border = "3px solid green";
  favouritesDiv.appendChild(img);
  logAction(`Moved ${img.src} to favorites`);
  const confirmMsg = document.createElement("p");
  confirmMsg.textContent = `Image ${img.dataset.index} selected as favorite number ${selectionCount}`;
  favouritesDiv.appendChild(confirmMsg);
  if (selectionCount === totalImages) {
    const finalMsg = document.createElement("p");
    finalMsg.textContent = "All images have been selected!";
    favouritesDiv.appendChild(finalMsg);
  }

  updateCounter();
}
function revertImage(img) {
  if (img.dataset.selected !== "true") return;
  selectionCount--;
  img.dataset.selected = "false";
  img.style.border = "";
  const index = parseInt(img.dataset.index, 10);
  const allImages = Array.from(picsDiv.querySelectorAll("img"));
  if (index <= allImages.length) {
    picsDiv.insertBefore(img, allImages[index - 1]);
  } else {
    picsDiv.appendChild(img);
  }
  logAction(`Reverted ${img.src} back to the main list`);
  updateCounter();
}
document.querySelectorAll("#pics img").forEach((img, i) => {
  img.dataset.index = i + 1;
  img.dataset.selected = "false";
  img.title = img.alt;

  img.addEventListener("click", selectImage);
  img.addEventListener("contextmenu", (e) => {
    e.preventDefault();
    revertImage(img);
  });
});
updateCounter();