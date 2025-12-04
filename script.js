const homeButton = document.getElementById("home-btn");
const aboutButton = document.getElementById("about-btn");
const projectButton = document.getElementById("project-btn");

const homeSection = document.getElementById("home-section");
const aboutSection = document.getElementById("about-section");
const projectSection = document.getElementById("project-section");

// Add event listeners for smooth scrolling
homeButton.addEventListener("click", () => {
    homeSection.scrollIntoView({ behavior: "smooth" });
});

aboutButton.addEventListener("click", () => {
    aboutSection.scrollIntoView({ behavior: "smooth" });
});

projectButton.addEventListener("click", () => {
    projectSection.scrollIntoView({ behavior: "smooth" });
});