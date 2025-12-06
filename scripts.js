// LOGIN MODAL
const loginBtn = document.getElementById("loginBtn");
const loginModal = document.getElementById("loginModal");
const closeModal = document.getElementById("closeModal");

loginBtn.onclick = () => {
  loginModal.classList.remove("hidden");
};

closeModal.onclick = () => {
  loginModal.classList.add("hidden");
};

window.onclick = (event) => {
  if(event.target === loginModal){
    loginModal.classList.add("hidden");
  }
};

// CARD ANIMATION ON SCROLL
window.addEventListener("scroll", () => {
  const cards = document.querySelectorAll(".card");
  cards.forEach((card) => {
    const pos = card.getBoundingClientRect().top;
    if(pos < window.innerHeight - 100){
      card.style.transform = "translateY(-10px) scale(1.05)";
      card.style.transition = "0.4s";
    }
  });
});

// GALLERY HOVER EFFECT
const galleryImgs = document.querySelectorAll(".gallery img");
galleryImgs.forEach((img) => {
  img.addEventListener("mouseover", () => {
    img.style.filter = "brightness(1.2)";
  });
  img.addEventListener("mouseout", () => {
    img.style.filter = "brightness(1)";
  });
});
