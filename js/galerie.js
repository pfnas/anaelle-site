fetch("photos.json")
  .then(response => response.json())
  .then(data => {
    const galerie = document.getElementById("galerie");

    data.images.forEach(src => {
      const img = document.createElement("img");
      img.src = src;
      img.alt = "Photo de la galerie";
      img.classList.add("galerie-item");
      galerie.appendChild(img);
    });
  })
  .catch(error => {
    console.error("Erreur lors du chargement des images :", error);
  });
