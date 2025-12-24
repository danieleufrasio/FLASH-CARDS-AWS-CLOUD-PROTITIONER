// script.js

let currentFlashIndex = 0;

const appRoot = document.getElementById("app-root");
const btnModeFlash = document.getElementById("btn-mode-flash");

btnModeFlash.addEventListener("click", () => {
  renderFlashcards();
});

// --------- FLASHCARDS ---------

function renderFlashcards() {
  const card = FLASHCARDS[currentFlashIndex];

  appRoot.innerHTML = `
    <div class="row justify-content-center">
      <div class="col-12 col-lg-8">
        <h2 class="mb-3 text-center">Flashcards – AWS Cloud Practitioner</h2>
        <p class="text-center text-muted mb-2">
          Toque no card para virar e use as setas para navegar. Leia em voz alta para reforçar a memorização.
        </p>

        <div class="flashcard-scene">
          <div class="flashcard" id="flashcard">
            <div class="flashcard-face flashcard-front">
              <h4 class="fw-bold mb-2">#${currentFlashIndex + 1} – Gatilho mental</h4>
              <p class="fs-4 mb-0">${card.front}</p>
            </div>
            <div class="flashcard-face flashcard-back">
              <h5 class="fw-bold mb-2">Lembre assim:</h5>
              <p class="mb-0">${card.back}</p>
            </div>
          </div>
        </div>

        <div class="d-flex justify-content-between align-items-center flashcard-controls mt-3">
          <button class="btn btn-outline-light" id="btn-prev-flash">&laquo; Anterior</button>
          <span class="text-muted">Card ${currentFlashIndex + 1} de ${FLASHCARDS.length}</span>
          <button class="btn btn-warning" id="btn-next-flash">Próximo &raquo;</button>
        </div>
      </div>
    </div>
  `;

  const flashEl = document.getElementById("flashcard");
  flashEl.addEventListener("click", () => {
    flashEl.classList.toggle("is-flipped");
  });

  document.getElementById("btn-prev-flash").addEventListener("click", () => {
    currentFlashIndex = (currentFlashIndex - 1 + FLASHCARDS.length) % FLASHCARDS.length;
    renderFlashcards();
  });

  document.getElementById("btn-next-flash").addEventListener("click", () => {
    currentFlashIndex = (currentFlashIndex + 1) % FLASHCARDS.length;
    renderFlashcards();
  });
}

// inicial
renderFlashcards();
