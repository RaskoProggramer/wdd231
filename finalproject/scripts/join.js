const joinForm = document.querySelector("#join-form");

joinForm.addEventListener("submit", () => {
    const timestamp = document.querySelector("#timestamp");

    timestamp.value = new Date().toISOString();

    console.log("Timestamp:", timestamp.value);
});