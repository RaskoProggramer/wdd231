
const hamButton = document.querySelector("#ham-btn");
const navigation = document.querySelector("#nav-bar");

hamButton.addEventListener("click", () => {

    navigation.classList.toggle("show");
    hamButton.classList.toggle("show");

    const isOpen = navigation.classList.contains("show");

    hamButton.setAttribute("aria-expanded", isOpen);

    hamButton.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

});
