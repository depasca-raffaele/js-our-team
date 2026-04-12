const teamContainer = document.querySelector('#team-container');

let teamCardsHTML = '';

// crea l'HTML per una card del team usando i dati del membro
function createTeamCardHTML(member) {
  return `
    <div class="col">
      <div class="card team-card h-100" data-member="${member.name}">
        <div class="row g-0 align-items-center">
          <div class="col-5">
            <img src="${member.img}" class="img-fluid rounded-start" alt="Foto di ${member.name}">
          </div>
          <div class="col-7">
            <div class="card-body team-card-content">
              <h3 class="card-title text-black mb-2">${member.name}</h3>
              <p class="card-text text-black-50 mb-2">${member.role}</p>
              <a class="card-link text-info" href="mailto:${member.email}">${member.email}</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

/**
 * Genera tutte le card del team e le inserisce nel container.
 */
function renderTeamCards() {
  teamCardsHTML = '';

  for (const member of teamMembers) {
    teamCardsHTML += createTeamCardHTML(member);
  }

  teamContainer.innerHTML = teamCardsHTML;
}

/**
 * Inizializza la pagina con le card dinamiche.
 */
  renderTeamCards();



