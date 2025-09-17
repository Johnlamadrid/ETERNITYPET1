// Manejo del formulario de recuerdos
const form = document.getElementById("memoryForm");
const memoryList = document.getElementById("memoryList");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const petName = document.getElementById("petName").value.trim();
  const petMemory = document.getElementById("petMemory").value.trim();
  const petPhoto = document.getElementById("petPhoto").files[0];

  if (petName && petMemory) {
    const memoryCard = document.createElement("div");
    memoryCard.classList.add("memory-card");

    // Si hay foto, la convertimos en base64 para mostrarla
    if (petPhoto) {
      const reader = new FileReader();
      reader.onload = function (event) {
        memoryCard.innerHTML = `
          <img src="${event.target.result}" alt="${petName}">
          <h3>🐾 ${petName}</h3>
          <p>${petMemory}</p>
        `;
        memoryList.appendChild(memoryCard);
      };
      reader.readAsDataURL(petPhoto);
    } else {
      memoryCard.innerHTML = `
        <h3>🐾 ${petName}</h3>
        <p>${petMemory}</p>
      `;
      memoryList.appendChild(memoryCard);
    }

    // Limpiar formulario
    form.reset();
  }
});
