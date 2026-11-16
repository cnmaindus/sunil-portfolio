
console.log("Welcome to Sunil Kochanur's Portfolio!");

const posterModal = document.getElementById("posterModal");
const modalImage = document.getElementById("modalImage");
const closeModal = document.getElementById("closeModal");
const modalDetails = document.getElementById("modalDetails");

const posters = document.querySelectorAll(".film-card img");

// OPEN POPUP
posters.forEach(function(poster) {

    poster.addEventListener("click", function() {

        posterModal.style.display = "flex";

        modalImage.src = poster.src;
        modalImage.alt = poster.alt;

        // Get year and language from the poster card
        const card = poster.closest(".film-card");

        const year = card.querySelector("h4");
        const language = card.querySelector("p");

        modalDetails.textContent =
            year.textContent + " | " + language.textContent;

    });

});

// CLOSE POPUP
function closePosterPopup() {
    posterModal.style.display = "none";
}

closeModal.addEventListener("click", closePosterPopup);

// CLOSE WHEN BACKGROUND IS CLICKED
posterModal.addEventListener("click", function(event) {

    if (event.target === posterModal) {
        closePosterPopup();
    }

});

// CLOSE USING ESCAPE KEY
document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        closePosterPopup();
    }

});
