document.addEventListener("DOMContentLoaded", async () => {
  const params = new URLSearchParams(window.location.search);
  const jobId = params.get("id"); // récupère l'id de l'offre depuis l'URL
  const offerContainer = document.getElementById("offer-container");
  const form = document.getElementById("application-form");
  const msg = document.getElementById("msg");

  // Charger les infos de l'offre
  try {
    const res = await fetch(`http://127.0.0.1:3000/api/v1/advertisements/${jobId}`);
    if (!res.ok) throw new Error("Offre introuvable");
    const offer = await res.json();

    offerContainer.innerHTML = `
      <h2 class="text-3xl font-bold mb-2">${offer.title}</h2>
      <p class="text-gray-600 mb-2"><strong>Entreprise :</strong> ${offer.company.name}</p>
      <p class="text-gray-600 mb-4">${offer.city} • ${offer.remoteWork}</p>
      <p class="mb-4"><strong>Description courte :</strong> ${offer.shortDescription}</p>
      <p class="mb-4"><strong>Description complète :</strong> ${offer.fullDescription}</p>
      <p class="text-gray-700"><strong>Salaire :</strong> ${offer.wages}</p>
    `;
  } catch (err) {
    console.error(err);
    offerContainer.innerHTML = `<p class="text-red-600 text-center">Erreur lors du chargement de l'offre.</p>`;
  }

  // Soumission du formulaire
  form.addEventListener("submit", async (e) => {
    e.preventDefault(); // ⛔ empêche l'envoi en GET dans l'URL

    const data = Object.fromEntries(new FormData(form).entries());
    data.advertisementId = jobId; // associer à l'offre

    try {
      const res = await fetch("http://127.0.0.1:3000/api/v1/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error(await res.text());

      msg.textContent = "Candidature envoyée avec succès 🎉";
      msg.className = "text-center text-green-600 font-semibold mt-4";
      form.reset();
    } catch (err) {
      console.error(err);
      msg.textContent = "Erreur lors de l'envoi de votre candidature 😕";
      msg.className = "text-center text-red-600 font-semibold mt-4";
    }
  });
});
