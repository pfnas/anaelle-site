// Liste des images du dossier album
const images = [
  "images/album/image1.jpg",
  "images/album/image2.jpg",
  "images/album/image3.jpg",
  "images/album/image4.jpg"
];

const galerie = document.getElementById("galerie");

images.forEach(src => {
  const img = document.createElement("img");
  img.src = src;
  img.alt = "Photo de la galerie Anaëlle";
  img.classList.add("galerie-item");
  galerie.appendChild(img);
});
