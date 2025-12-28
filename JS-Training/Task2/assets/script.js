// ============================= Task 1 ============================
const themeToggleBtn = document.querySelector(".theme-toggle-btn");
const themeIcon = document.querySelector(".theme-icon");
const taskOneContainer = document.querySelector(".task-one-container");

const moonIcon = "./assets/images/icons/moon.svg";
const sunIcon = "./assets/images/icons/sun.svg";

themeToggleBtn.addEventListener("click", () => {
  taskOneContainer.classList.toggle("light-mode");

  if (taskOneContainer.classList.contains("light-mode")) {
    themeIcon.src = moonIcon;
  } else {
    themeIcon.src = sunIcon;
  }
});

// ============================= Task 2 ============================
const colorOptions = document.querySelector(".color-options");
const themePreview = document.querySelector(".theme-preview");

const colorMap = {
  "color-db": "#3498db",
  "color-3c": "#e74c3c",
  "color-71": "#2ecc71",
  "color-0f": "#f1c40f"
};

colorOptions.addEventListener("click", (e) => {
  if (e.target.classList.contains("color-box")) {
    const color = colorMap[e.target.id];
    if (color) {
      themePreview.style.color = color;
    }
  }
});

// ============================= Task 3 ============================
const accordionHeaders = document.querySelectorAll(".accordion-header");

accordionHeaders.forEach(header => {
  header.addEventListener("click", () => {
    const clickedItem = header.parentElement;
    const wasActive = clickedItem.classList.contains("active");

    document.querySelectorAll(".accordion-item").forEach(item => {
      item.classList.remove("active");
    });

    if (!wasActive) {
      clickedItem.classList.add("active");
    }
  });
});

// ============================= Task 4 ============================
const editorToolbar = document.querySelector(".editor-toolbar");
const editableArea = document.getElementById("editable-area");
let currentFontSize = 16;

editorToolbar.addEventListener("click", (e) => {
  const target = e.target;
  if (target.tagName === "BUTTON") {
    const command = target.dataset.command;

    switch (command) {
      case "clear":
        editableArea.innerHTML = "";
        editableArea.className = 'editable-area';
        editableArea.style.fontSize = '16px';
        editableArea.style.textAlign = 'left';
        editableArea.style.color = '#000';
        currentFontSize = 16;
        break;
      case "increase-size":
        currentFontSize += 2;
        editableArea.style.fontSize = `${currentFontSize}px`;
        break;
      case "decrease-size":
        currentFontSize = Math.max(8, currentFontSize - 2);
        editableArea.style.fontSize = `${currentFontSize}px`;
        break;
      case "bold":
        editableArea.classList.toggle("editor-bold");
        break;
      case "italic":
        editableArea.classList.toggle("editor-italic");
        break;
      case "justifyLeft":
        editableArea.style.textAlign = "left";
        break;
      case "justifyCenter":
        editableArea.style.textAlign = "center";
        break;
      case "justifyRight":
        editableArea.style.textAlign = "right";
        break;
    }
  }
});

const colorPicker = editorToolbar.querySelector(".editor-color-picker");
colorPicker.addEventListener("input", (e) => {
  editableArea.style.color = e.target.value;
});

// ============================= Task 5 ============================
const thumbnailsContainer = document.querySelector(".product-thumbnails");
const mainProductImage = document.getElementById("main-product-image");
const allThumbnails = document.querySelectorAll(".thumbnail-img");

thumbnailsContainer.addEventListener("click", (e) => {
  if (e.target.classList.contains("thumbnail-img")) {
    mainProductImage.src = e.target.src;

    allThumbnails.forEach(thumb => thumb.classList.remove("active-thumbnail"));
    e.target.classList.add("active-thumbnail");
  }
});