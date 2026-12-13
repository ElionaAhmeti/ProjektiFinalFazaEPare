const learnMoreButton = document.querySelector(".hero-button");

if (learnMoreButton) {
    learnMoreButton.addEventListener("click", function (event) {
        event.preventDefault();

        const aboutSection = document.getElementById("about-info");

        if (aboutSection) {
            aboutSection.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
}
