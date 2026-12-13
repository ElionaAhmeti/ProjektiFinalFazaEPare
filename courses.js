const courseSearch = document.getElementById("courseSearch");
const courseCards = document.querySelectorAll(".course-card");

if (courseSearch) {
    courseSearch.addEventListener("input", function () {
        const searchValue = this.value.toLowerCase().trim();

        courseCards.forEach(function (card) {
            const courseName = card.textContent.toLowerCase();

            if (courseName.includes(searchValue)) {
                card.style.display = "";
            } else {
                card.style.display = "none";
            }
        });
    });
}

// BUTONAT SHIKO ME SHUME
const courseButtons = document.querySelectorAll(".course-button");

courseButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const courseId = this.getAttribute("data-course");
        const courseDetails = document.getElementById(courseId);

        if (courseDetails) {
            courseDetails.hidden = !courseDetails.hidden;
        }
    });
});
