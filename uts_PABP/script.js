// Toggle Mobile Menu
const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});

// Smooth Scrolling & Auto-close Mobile Menu on Click
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
        e.preventDefault();
        
        // Tutup menu mobile jika sedang terbuka
        navLinks.classList.remove("show");

        document.querySelector(this.getAttribute("href")).scrollIntoView({
            behavior: "smooth"
        });
    });
});

// Gallery Popup (Fungsi diletakkan di luar agar bisa dipanggil HTML)
function openImage(img) {
    let popup = document.getElementById("popup");
    let popupImg = document.getElementById("popup-img");

    popup.style.display = "flex";
    popupImg.src = img.src;
}

// Tutup popup jika diklik di mana saja
document.getElementById("popup").onclick = function() {
    this.style.display = "none";
};