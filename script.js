const links = [...document.querySelectorAll(".gallery a")];
const lightbox = document.querySelector(".lightbox");
const lightboxImage = lightbox.querySelector("img");
let current = 0;

function show(index) {
  current = (index + links.length) % links.length;
  const link = links[current];
  lightboxImage.src = link.href;
  lightboxImage.alt = link.querySelector("img").alt;
}

links.forEach((link, index) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    show(index);
    lightbox.showModal();
  });
});

lightbox.querySelector(".lb-close").addEventListener("click", () => lightbox.close());
lightbox.querySelector(".lb-prev").addEventListener("click", () => show(current - 1));
lightbox.querySelector(".lb-next").addEventListener("click", () => show(current + 1));

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    lightbox.close();
  }
});

document.addEventListener("keydown", (event) => {
  if (!lightbox.open) {
    return;
  }
  if (event.key === "ArrowLeft") {
    show(current - 1);
  } else if (event.key === "ArrowRight") {
    show(current + 1);
  }
});
