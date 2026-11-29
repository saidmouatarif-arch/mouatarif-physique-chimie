
document.addEventListener("DOMContentLoaded", function () {

  // ==========================================
  // 1. OUTILS GENERAUX
  // ==========================================

  function lireStockage(cle) {
    try {
      return JSON.parse(localStorage.getItem(cle) || "[]");
    } catch (erreur) {
      return [];
    }
  }

  function enregistrerStockage(cle, donnees) {
    try {
      localStorage.setItem(cle, JSON.stringify(donnees));
      return true;
    } catch (erreur) {
      alert("Erreur lors de la sauvegarde des données.");
      return false;
    }
  }

  function dateAujourdhui() {
    const date = new Date();
    const annee = date.getFullYear();
    const mois = String(date.getMonth() + 1).padStart(2, "0");
    const jour = String(date.getDate()).padStart(2, "0");
    return `${annee}-${mois}-${jour}`;
  }

  // ==========================================
  // 2. DONNEES
  // ==========================================

  let eleves = lireStockage("mouatarif_eleves");
  let notes = lireStockage("mouatarif_notes");
  let remarques = lireStockage("mouatarif_remarques");
  let absences = lireStockage("mouatarif_absences");

  // ==========================================
  // 3. ELEMENTS HTML
  // ==========================================

  const nomInput = document.getElementById("nomEleve");
  const prenomInput = document.getElementById("prenomEleve");
  const classeInput = document.getElementById("classeEleve");
  const boutonAjouter = document.getElementById("ajouterEleve");
  const listeEleves = document.getElementById("listeEleves");

  const dateNaissanceInput = document.getElementById("dateNaissance");
  const parentInput = document.getElementById("parentEleve");
  const telephoneInput = document.getElementById("telephoneParent");
  const adresseInput = document.getElementById("adresseEleve");
  const observationsInput = document.getElementById("observationsEleve");

  const selectEleveNote = document.getElementById("eleveNote");
  const selectMatiere = document.getElementById("matiereNote");
  const inputNote = document.getElementById("noteEleve");
  const boutonNote = document.getElementById("ajouterNote");
  const listeNotes = document.getElementById("listeNotes");

  const selectEleveRemarque = document.getElementById("eleveRemarque");
  const dateRemarqueInput = document.getElementById("dateRemarque");
  const typeRemarqueInput = document.getElementById("typeRemarque");
  const texteRemarqueInput = document.getElementById("texteRemarque");
  const boutonRemarque = document.getElementById("ajouterRemarque");
  const listeRemarques = document.getElementById("listeRemarques");

  const selectEleveAbsence = document.getElementById("eleveAbsence");
  const dateAbsenceInput = document.getElementById("dateAbsence");
  const typeAbsenceInput = document.getElementById("typeAbsence");
  const dureeAbsenceInput = document.getElementById("dureeAbsence");
  const justificationInput = document.getElementById("justificationAbsence");
  const motifAbsenceInput = document.getElementById("motifAbsence");
  const boutonAbsence = document.getElementById("ajouterAbsence");
  const listeAbsences = document.getElementById("listeAbsences");

  // ==========================================
  // 4. STATISTIQUES DU TABLEAU DE BORD
  // ==========================================

  function mettreAJourStatistiques() {
    const cartes = document.querySelectorAll(".cards .card");

    if (cartes.length >= 4) {
      const nombreClasses = new Set(
        eleves.map(eleve => eleve.classe).filter(Boolean)
      ).size;

      const valeurs = [
        eleves.length,
        nombreClasses,
        notes.length,
        absences.length
      ];

      cartes.forEach((carte, index) => {
        const valeur = carte.querySelector("h2");

        if (valeur && valeurs[index] !== undefined) {
          valeur.textContent = valeurs[index];
        }
      });
    }
  }

  // ==========================================
  // 5. GESTION DES ELEVES
  // ==========================================

  function afficherEleves() {
    if (!listeEleves) return;

    listeEleves.innerHTML = "";

    eleves.forEach((eleve, index) => {
      const ligne = document.createElement("tr");

      [eleve.nom, eleve.prenom, eleve.classe].forEach(texte => {
        const cellule = document.createElement("td");
        cellule.textContent = texte || "";
        ligne.appendChild(cellule);
      });

      const celluleAction = document.createElement("td");
      const boutonSupprimer = document.createElement("button");

      boutonSupprimer.textContent = "Supprimer";
      boutonSupprimer.className = "btn";
      boutonSupprimer.style.background = "#d9534f";
      boutonSupprimer.style.color = "white";

      boutonSupprimer.addEventListener("click", function () {
        if (confirm(
          "Voulez-vous vraiment supprimer cet élève ?"
        )) {
          eleves.splice(index, 1);

          if (enregistrerStockage("mouatarif_eleves", eleves)) {
            afficherEleves();
            actualiserListesEleves();
            mettreAJourStatistiques();
          }
        }
      });

      celluleAction.appendChild(boutonSupprimer);
      ligne.appendChild(celluleAction);

      listeEleves.appendChild(ligne);
    });

    mettreAJourStatistiques();
  }

  if (boutonAjouter) {
    boutonAjouter.addEventListener("click", function () {

      const nom = nomInput.value.trim();
      const prenom = prenomInput.value.trim();
      const classe = classeInput.value;

      if (!nom || !prenom || !classe) {
        alert("Veuillez remplir le nom, le prénom et la classe.");
        return;
      }

      const nouvelEleve = {
        nom: nom,
        prenom: prenom,
        classe: classe,
        dateNaissance: dateNaissanceInput?.value || "",
        parent: parentInput?.value.trim() || "",
        telephone: telephoneInput?.value.trim() || "",
        adresse: adresseInput?.value.trim() || "",
        observations: observationsInput?.value.trim() || ""
      };

      eleves.push(nouvelEleve);

      if (!enregistrerStockage("mouatarif_eleves", eleves)) {
        eleves.pop();
        return;
      }

      afficherEleves();
      actualiserListesEleves();

      [
        nomInput,
        prenomInput,
        dateNaissanceInput,
        parentInput,
        telephoneInput,
        adresseInput,
        observationsInput
      ].forEach(input => {
        if (input) input.value = "";
      });

      classeInput.value = "";

      alert("Élève ajouté avec succès !");
    });
  }

  // ==========================================
  // 6. LISTES DES ELEVES
  // ==========================================

  function remplirListe(selecteur) {
    if (!selecteur) return;

    selecteur.innerHTML =
      '<option value="">Choisir un élève</option>';

    eleves.forEach((eleve, index) => {
      const option = document.createElement("option");

      option.value = index;
      option.textContent =
        `${eleve.nom} ${eleve.prenom} - ${eleve.classe}`;

      selecteur.appendChild(option);
    });
  }

  function actualiserListesEleves() {
    remplirListe(selectEleveNote);
    remplirListe(selectEleveRemarque);
    remplirListe(selectEleveAbsence);
  }

  // ==========================================
  // 7. GESTION DES NOTES
  // ==========================================

  function afficherNotes() {
    if (!listeNotes) return;

    listeNotes.innerHTML = "";

    notes.forEach(note => {
      const ligne = document.createElement("tr");

      [
        note.eleve,
        note.matiere,
        note.valeur + "/20"
      ].forEach(texte => {
        const cellule = document.createElement("td");
        cellule.textContent = texte || "";
        ligne.appendChild(cellule);
      });

      listeNotes.appendChild(ligne);
    });
  }

  if (boutonNote) {
    boutonNote.addEventListener("click", function () {

      const index = selectEleveNote.value;
      const matiere = selectMatiere.value;
      const valeurSaisie = inputNote.value;
      const valeur = Number(valeurSaisie);

      if (
        index === "" ||
        valeurSaisie === "" ||
        !Number.isFinite(valeur) ||
        valeur < 0 ||
        valeur > 20
      ) {
        alert("Veuillez sélectionner un élève et saisir une note entre 0 et 20.");
        return;
      }

      const eleve = eleves[Number(index)];

      if (!eleve) {
        alert("Élève introuvable.");
        return;
      }

      notes.push({
        eleve: eleve.nom + " " + eleve.prenom,
        matiere: matiere,
        valeur: valeur
      });

      if (!enregistrerStockage("mouatarif_notes", notes)) {
        notes.pop();
        return;
      }

      afficherNotes();
      mettreAJourStatistiques();

      inputNote.value = "";

      alert("Note enregistrée avec succès !");
    });
  }

  // ==========================================
  // 8. GESTION DES REMARQUES
  // ==========================================

  function afficherRemarques() {
    if (!listeRemarques) return;

    listeRemarques.innerHTML = "";

    remarques.forEach(remarque => {
      const ligne = document.createElement("tr");

      [
        remarque.date,
        remarque.eleve,
        remarque.type,
        remarque.texte
      ].forEach(texte => {
        const cellule = document.createElement("td");
        cellule.textContent = texte || "";
        ligne.appendChild(cellule);
      });

      listeRemarques.appendChild(ligne);
    });
  }

  if (dateRemarqueInput) {
    dateRemarqueInput.value = dateAujourdhui();
  }

  if (boutonRemarque) {
    boutonRemarque.addEventListener("click", function () {

      const index = selectEleveRemarque.value;
      const date = dateRemarqueInput.value;
      const type = typeRemarqueInput.value;
      const texte = texteRemarqueInput.value.trim();

      if (index === "" || !date || !texte) {
        alert("Veuillez remplir les champs obligatoires.");
        return;
      }

      const eleve = eleves[Number(index)];

      if (!eleve) {
        alert("Élève introuvable.");
        return;
      }

      remarques.push({
        date: date,
        eleve: eleve.nom + " " + eleve.prenom,
        type: type,
        texte: texte
      });

      if (!enregistrerStockage("mouatarif_remarques", remarques)) {
        remarques.pop();
        return;
      }

      afficherRemarques();
      texteRemarqueInput.value = "";

      alert("Remarque enregistrée avec succès !");
    });
  }

  // ==========================================
  // 9. GESTION DES ABSENCES ET RETARDS
  // ==========================================

  function afficherAbsences() {
    if (!listeAbsences) return;

    listeAbsences.innerHTML = "";

    absences.forEach(absence => {
      const ligne = document.createElement("tr");

      [
        absence.date,
        absence.eleve,
        absence.type,
        absence.duree + " h",
        absence.justification,
        absence.motif
      ].forEach(texte => {
        const cellule = document.createElement("td");
        cellule.textContent = texte || "";
        ligne.appendChild(cellule);
      });

      listeAbsences.appendChild(ligne);
    });
  }

  if (dateAbsenceInput) {
    dateAbsenceInput.value = dateAujourdhui();
  }

  if (boutonAbsence) {
    boutonAbsence.addEventListener("click", function () {

      const index = selectEleveAbsence.value;
      const date = dateAbsenceInput.value;
      const type = typeAbsenceInput.value;
      const dureeSaisie = dureeAbsenceInput.value;
      const duree = Number(dureeSaisie);
      const justification = justificationInput.value;
      const motif = motifAbsenceInput.value.trim();

      if (
        index === "" ||
        !date ||
        dureeSaisie === "" ||
        !Number.isFinite(duree) ||
        duree <= 0
      ) {
        alert("Veuillez sélectionner un élève et saisir une durée valide.");
        return;
      }

      const eleve = eleves[Number(index)];

      if (!eleve) {
        alert("Élève introuvable.");
        return;
      }

      absences.push({
        date: date,
        eleve: eleve.nom + " " + eleve.prenom,
        type: type,
        duree: duree,
        justification: justification,
        motif: motif
      });

      if (!enregistrerStockage("mouatarif_absences", absences)) {
        absences.pop();
        return;
      }

      afficherAbsences();// ===============================
// GESTION DES DEVOIRS
// ===============================

let devoirs = JSON.parse(
  localStorage.getItem("mouatarif_devoirs") || "[]"
);

const titreDevoir = document.getElementById("titreDevoir");
const classeDevoir = document.getElementById("classeDevoir");
const dateDevoir = document.getElementById("dateDevoir");
const noteMaxDevoir = document.getElementById("noteMaxDevoir");
const observationDevoir = document.getElementById("observationDevoir");
const ajouterDevoir = document.getElementById("ajouterDevoir");
const listeDevoirs = document.getElementById("listeDevoirs");

function afficherDevoirs() {
  if (!listeDevoirs) return;

  listeDevoirs.innerHTML = "";

  devoirs.forEach((devoir) => {
    const ligne = document.createElement("tr");

    [
      devoir.titre,
      devoir.classe,
      devoir.date,
      devoir.noteMax + "/20",
      devoir.observation
    ].forEach(texte => {
      const cellule = document.createElement("td");
      cellule.textContent = texte || "-";
      ligne.appendChild(cellule);
    });

    listeDevoirs.appendChild(ligne);
  });
}

if (ajouterDevoir) {
  ajouterDevoir.addEventListener("click", function () {
    const titre = titreDevoir.value.trim();
    const classe = classeDevoir.value;
    const date = dateDevoir.value;
    const noteMax = Number(noteMaxDevoir.value);
    const observation = observationDevoir.value.trim();

    if (!titre || !classe || !date || !noteMax || noteMax < 1) {
      alert("Veuillez remplir les champs obligatoires.");
      return;
    }

    devoirs.push({
      titre,
      classe,
      date,
      noteMax,
      observation
    });

    localStorage.setItem(
      "mouatarif_devoirs",
      JSON.stringify(devoirs)
    );

    afficherDevoirs();

    titreDevoir.value = "";
    classeDevoir.value = "";
    dateDevoir.value = "";
    noteMaxDevoir.value = "20";
    observationDevoir.value = "";

    alert("Devoir enregistré avec succès !");
  });
}

afficherDevoirs();
      mettreAJourStatistiques();

      dureeAbsenceInput.value = "";
      motifAbsenceInput.value = "";

      alert("Absence enregistrée avec succès !");
    });
  }

  // ==========================================
  // 10. INITIALISATION DE LA PLATEFORME
  // ==========================================

  afficherEleves();
  actualiserListesEleves();
  afficherNotes();
  afficherRemarques();
  afficherAbsences();

  mettreAJourStatistiques();

});
