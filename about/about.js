
document.addEventListener("DOMContentLoaded", function () {

    console.log("About Project page loaded successfully!");

    const sections = document.querySelectorAll("main section");

    sections.forEach(function (section) {
        section.addEventListener("mouseenter", function () {
            section.style.transition = "box-shadow 0.3s ease";
            section.style.boxShadow = "0 5px 18px rgba(0, 0, 0, 0.12)";
        });

        section.addEventListener("mouseleave", function () {
            section.style.boxShadow = "0 3px 12px rgba(0, 0, 0, 0.06)";
        });
    });

});
