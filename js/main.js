document.addEventListener("DOMContentLoaded", () => {
    const passport = document.getElementById("passport");
    if (!passport) return;
    const toggle = () => {
        const flipped = passport.classList.toggle("is-flipped");
        passport.setAttribute("aria-pressed", String(flipped));
        passport.querySelector(".passport-back")?.setAttribute("aria-hidden", String(!flipped));
    };
    passport.addEventListener("click", toggle);
    passport.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            toggle();
        }
    });
});
