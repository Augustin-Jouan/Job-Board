document.addEventListener("DOMContentLoaded", async () => {
  const container = document.querySelector(".job-container");

  async function loadJobs() {
    try {
      const res = await fetch("http://127.0.0.1:3000/api/v1/advertisements");
      if (!res.ok) throw new Error("Impossible de charger les offres");

      const jobs = await res.json();

      // Si aucune offre
      if (!jobs || jobs.length === 0) {
        container.innerHTML = `<p class="text-center text-gray-500 col-span-3">Aucune offre disponible pour le moment.</p>`;
        return;
      }

      container.innerHTML = "";

      // Tri alphabétique des offres par entreprise
      jobs.sort((a, b) => (a.company?.name || "").localeCompare(b.company?.name || ""));

      jobs.forEach((job) => {
        const card = document.createElement("div");
        card.className =
          "bg-white rounded-xl shadow-md p-5 hover:shadow-lg transition cursor-pointer border border-gray-200";

        // Structure de la carte
        card.innerHTML = `
          <div class="flex flex-col h-full justify-between">
            <div>
              <h3 class="text-xl font-semibold text-blue-700 mb-1">${job.title}</h3>
              <p class="text-gray-600 text-sm mb-1">${job.company?.name ?? "Entreprise inconnue"}</p>
              <p class="text-gray-500 text-sm mb-2">${job.city} • ${job.workingTime}</p>
              <p class="text-gray-700 text-sm mb-4">${job.shortDescription}</p>
            </div>
            <div class="flex justify-between items-center mt-2">
              <span class="text-sm text-gray-600 font-medium">${job.wages ?? "Salaire non précisé"}</span>
              <button class="bg-blue-600 hover:bg-blue-700 text-white text-sm py-1 px-3 rounded">Voir l'offre</button>
            </div>
          </div>
        `;

        // Clique sur la carte ou le bouton = redirection vers la page de l’offre
        card.addEventListener("click", () => {
          window.location.href = `job_ad.html?id=${job.id}`;
        });

        container.appendChild(card);
      });
    } catch (err) {
      console.error("Erreur lors du chargement des offres :", err);
      container.innerHTML = `
        <p class="text-center text-red-600 col-span-3">
          Une erreur est survenue lors du chargement des offres.
        </p>`;
    }
  }

  // Charger les offres au démarrage
  loadJobs();
});
