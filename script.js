
document.addEventListener("DOMContentLoaded", function () {

  // ==========================================
  // FONCTION DE LECTURE DU STOCKAGE
  // ==========================================

  function lireStockage(cle) {
    try {
      return JSON.parse(localStorage.getItem(cle) || "[]");
    } catch (erreur) {
      return [];
    }
  }

  // ==========================================
  // 1. GESTION DES ELEVES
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

  let eleves = lireStockage("mouatarif_eleves");

  function sauvegarderEleves() {
    localStorage.setItem(
      "mouatarif_eleves",
      JSON.stringify(eleves)
    );

    afficherEleves();
    actualiserListesEleves();
  }

  function afficherEleves() {

    if (!listeEleves) return;

    listeEleves.innerHTML = "";

    eleves.forEach((eleve, index) => {

      const ligne = document.createElement("tr");

      [
        eleve.nom,
        eleve.prenom,
        eleve.classe
      ].forEach(texte => {
        const cellule = document.createElement("td");
        cellule.textContent = texte || "";
        ligne.appendChild(cellule);
      });

      const action = document.createElement("td");
      const supprimer = document.createElement("button");

      supprimer.textContent = "Supprimer";
      supprimer.className = "btn";
      supprimer.style.background = "#d9534f";
      supprimer.style.color = "white";

      supprimer.addEventListener("click", function () {

        if (confirm("Voulez-vous supprimer cet élève ?")) {

          eleves.splice(index, 1);

          sauvegarderEleves();
        }
      });

      action.appendChild(supprimer);
      ligne.appendChild(action);

      listeEleves.appendChild(ligne);
    });

    mettreAJourStatistiques();
  }

  function mettreAJourStatistiques() {

    const cartes = document.querySelectorAll(".cards .card");

    if (cartes.length >= 2) {

      const nombreClasses = new Set(
        eleves.map(eleve => eleve.classe)
      ).size;

      const nombreEleves = cartes[0].querySelector("h2");
      const nombreClassesElement = cartes[1].querySelector("h2");

      if (nombreEleves) {
        nombreEleves.textContent = eleves.length;
      }

      if (nombreClassesElement) {
        nombreClassesElement.textContent = nombreClasses;
      }
    }
  }

  if (boutonAjouter) {

    boutonAjouter.addEventListener("click", function () {

      const nom = nomInput ? nomInput.value.trim() : "";
      const prenom = prenomInput ? prenomInput.value.trim() : "";
      const classe = classeInput ? classeInput.value : "";

      if (!nom || !prenom || !classe) {
        alert("Veuillez remplir le nom, le prénom et la classe.");
        return;
      }

      const nouvelEleve = {
        nom: nom,
        prenom: prenom,
        classe: classe,
        dateNaissance: dateNaissanceInput ? dateNaissanceInput.value : "",
        parent: parentInput ? parentInput.value.trim() : "",
        telephone: telephoneInput ? telephoneInput.value.trim() : "",
        adresse: adresseInput ? adresseInput.value.trim() : "",
        observations: observationsInput ? observationsInput.value.trim() : ""
      };

      eleves.push(nouvelEleve);

      sauvegarderEleves();

      nomInput.value = "";
      prenomInput.value = "";
      classeInput.value = "";

      if (dateNaissanceInput) dateNaissanceInput.value = "";
      if (parentInput) parentInput.value = "";
      if (telephoneInput) telephoneInput.value = "";
      if (adresseInput) adresseInput.value = "";
      if (observationsInput) observationsInput.value = "";

      alert("Élève ajouté avec succès !");
    });
  }

  // ==========================================
  // 2. ACTUALISATION DES LISTES D'ELEVES
  // ==========================================

  function remplirListe(selecteur) {

    if (!selecteur) return;

    selecteur.innerHTML =
      '<option value="">Choisir un élève</option>';

    eleves.forEach((eleve, index) => {

      const option = document.createElement("option");

      option.value = index;
      option.textContent =
        eleve.nom + " " + eleve.prenom + " - " + eleve.classe;

      selecteur.appendChild(option);
    });
  }

  function actualiserListesEleves() {

    remplirListe(document.getElementById("eleveNote"));
    remplirListe(document.getElementById("eleveRemarque"));
    remplirListe(document.getElementById("eleveAbsence"));
  }

  // ==========================================
  // 3. GESTION DES NOTES
  // ==========================================

  const selectEleveNote = document.getElementById("eleveNote");
  const selectMatiere = document.getElementById("matiereNote");
  const inputNote = document.getElementById("noteEleve");
  const boutonNote = document.getElementById("ajouterNote");
  const listeNotes = document.getElementById("listeNotes");

  let notes = lireStockage("mouatarif_notes");

  function sauvegarderNotes() {

    localStorage.setItem(
      "mouatarif_notes",
      JSON.stringify(notes)
    );

    afficherNotes();
  }

  function afficherNotes() {

    if (!listeNotes) return;

    listeNotes.innerHTML = "";

    notes.forEach((note, index) => {

      const ligne = document.createElement("tr");

      [
        note.eleve,
        note.matiere,
        note.valeur + "/20"
      ].forEach(texte => {

        const cellule = document.createElement("td");
        cellule.textContent = texte;

        ligne.appendChild(cellule);
      });

      const action = document.createElement("td");
      const supprimer = document.createElement("button");

      supprimer.textContent = "Supprimer";
      supprimer.className = "btn";
      supprimer.style.background = "#d9534f";
      supprimer.style.color = "white";

      supprimer.addEventListener("click", function () {

        if (confirm("Voulez-vous supprimer cette note ?")) {

          notes.splice(index, 1);

          sauvegarderNotes();
        }
      });

      action.appendChild(supprimer);
      ligne.appendChild(action);

      listeNotes.appendChild(ligne);
    });
  }

  if (boutonNote) {

    boutonNote.addEventListener("click", function () {

      const index = selectEleveNote ? selectEleveNote.value : "";
      const matiere = selectMatiere ? selectMatiere.value : "";
      const valeurSaisie = inputNote ? inputNote.value : "";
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

      const eleve = eleves[index];

      if (!eleve) {
        alert("Élève introuvable. Veuillez actualiser la page.");
        return;
      }

      notes.push({
        eleve: eleve.nom + " " + eleve.prenom,
        matiere: matiere,
        valeur: valeur
      });

      sauvegarderNotes();

      if (inputNote) inputNote.value = "";

      alert("Note enregistrée avec succès !");
    });
  }

  // ==========================================
  // 4. GESTION DES REMARQUES
  // ==========================================

  const selectEleveRemarque = document.getElementById("eleveRemarque");
  const dateRemarqueInput = document.getElementById("dateRemarque");
  const typeRemarqueInput = document.getElementById("typeRemarque");
  const texteRemarqueInput = document.getElementById("texteRemarque");
  const boutonRemarque = document.getElementById("ajouterRemarque");
  const listeRemarques = document.getElementById("listeRemarques");

  let remarques = lireStockage("mouatarif_remarques");

  if (dateRemarqueInput) {
    dateRemarqueInput.value = new Date().toLocaleDateString("en-CA");
  }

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
      ].forEach(contenu => {

        const cellule = document.createElement("td");
        cellule.textContent = contenu || "";

        ligne.appendChild(cellule);
      });

      listeRemarques.appendChild(ligne);
    });
  }

  if (boutonRemarque) {

    boutonRemarque.addEventListener("click", function () {

      const index = selectEleveRemarque ? selectEleveRemarque.value : "";
      const date = dateRemarqueInput ? dateRemarqueInput.value : "";
      const type = typeRemarqueInput ? typeRemarqueInput.value : "";
      const texte = texteRemarqueInput ? texteRemarqueInput.value.trim() : "";

      if (index === "" || !date || !texte) {
        alert("Veuillez remplir les champs obligatoires.");
        return;
      }

      const eleve = eleves[index];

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

      localStorage.setItem(
        "mouatarif_remarques",
        JSON.stringify(remarques)
      );

      afficherRemarques();

      if (texteRemarqueInput) texteRemarqueInput.value = "";

      alert("Remarque enregistrée avec succès !");
    });
  }

  // ==========================================
  // 5. GESTION DES ABSENCES
  // ==========================================

  const selectEleveAbsence = document.getElementById("eleveAbsence");
  const dateAbsenceInput = document.getElementById("dateAbsence");
  const typeAbsenceInput = document.getElementById("typeAbsence");
  const dureeAbsenceInput = document.getElementById("dureeAbsence");
  const justificationInput = document.getElementById("justificationAbsence");
  const motifAbsenceInput = document.getElementById("motifAbsence");
  const boutonAbsence = document.getElementById("ajouterAbsence");
  const listeAbsences = document.getElementById("listeAbsences");

  let absences = lireStockage("mouatarif_absences");

  if (dateAbsenceInput) {
    dateAbsenceInput.value = new Date().toLocaleDateString("en-CA");
  }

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
      ].forEach(contenu => {

        const cellule = document.createElement("td");
        cellule.textContent = contenu || "";

        ligne.appendChild(cellule);
      });

      listeAbsences.appendChild(ligne);
    });
  }

  if (boutonAbsence) {

    boutonAbsence.addEventListener("click", function () {

      const index = selectEleveAbsence ? selectEleveAbsence.value : "";
      const date = dateAbsenceInput ? dateAbsenceInput.value : "";
      const type = typeAbsenceInput ? typeAbsenceInput.value : "";
      const dureeSaisie = dureeAbsenceInput ? dureeAbsenceInput.value : "";
      const duree = Number(dureeSaisie);
      const justification = justificationInput ? justificationInput.value : "";
      const motif = motifAbsenceInput ? motifAbsenceInput.value.trim() : "";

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

      const eleve = eleves[index];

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

      localStorage.setItem(
        "mouatarif_absences",
        JSON.stringify(absences)
      );

      afficherAbsences();

      if (dureeAbsenceInput) dureeAbsenceInput.value = "";
      if (motifAbsenceInput) motifAbsenceInput.value = "";

      alert("Absence enregistrée avec succès !");
    });
  }

  // ==========================================
  // 6. AFFICHAGE INITIAL
  // ==========================================

  afficherEleves();
  actualiserListesEleves();
  afficherNotes();
  afficherRemarques();
  afficherAbsences();

});
