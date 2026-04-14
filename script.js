function toggleMenu() {
    const nav = document.querySelector("nav");
    nav.classList.toggle("active");
}
// Espera alguns segundos para aparecer
setTimeout(() => {
    document.getElementById("whatsapp-msg").classList.add("show");
}, 3000);