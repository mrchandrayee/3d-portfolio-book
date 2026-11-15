const book = document.getElementById("book");
const sheets = [...document.querySelectorAll(".sheet")];
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const pageStatus = document.getElementById("pageStatus");

const pageNames = ["Cover", "About Me", "Skills", "Experience", "Projects", "Achievements", "Contact", "Thank You"];
let current = 0;

function updateBook() {
  sheets.forEach((sheet, index) => {
    const flipped = index < current / 2;
    sheet.classList.toggle("flipped", flipped);
    sheet.style.zIndex = flipped ? index + 1 : sheets.length - index + 1;
  });

  // Shift the closed cover slightly to keep the open book visually centered.
  book.style.transform = current === 0 ? "translateX(0)" :
    current === pageNames.length ? "translateX(0)" : "translateX(0)";

  pageStatus.textContent = `${pageNames[current]} · ${current + 1} / ${pageNames.length}`;
  prevBtn.disabled = current === 0;
  nextBtn.disabled = current === pageNames.length;
}

function nextPage() {
  if (current < pageNames.length) {
    current++;
    updateBook();
  }
}

function previousPage() {
  if (current > 0) {
    current--;
    updateBook();
  }
}

nextBtn.addEventListener("click", nextPage);
prevBtn.addEventListener("click", previousPage);

document.addEventListener("keydown", event => {
  if (event.key === "ArrowRight") nextPage();
  if (event.key === "ArrowLeft") previousPage();
});

// Click either side of the book to turn a page.
book.addEventListener("click", event => {
  if (event.target.closest("a")) return;
  const rect = book.getBoundingClientRect();
  const localX = event.clientX - rect.left;
  if (localX > rect.width * .52) nextPage();
  else previousPage();
});

updateBook();
