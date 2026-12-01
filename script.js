
/* 1. Récupérer les éléments HTML */

const form = document.getElementById("cv-form");

const fullname = document.getElementById("fullname");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const address = document.getElementById("address");
const photo = document.getElementById("photo");

const cvName = document.getElementById("cv-name");
const cvEmail = document.getElementById("cv-email");
const cvPhone = document.getElementById("cv-phone");
const cvAddress = document.getElementById("cv-address");
const profile = document.getElementById("profile");
const cvProfile = document.getElementById("cv-profile");
const diploma = document.getElementById("diploma");
const school = document.getElementById("school");
const year = document.getElementById("year");

const cvDiploma = document.getElementById("cv-diploma");
const cvSchool = document.getElementById("cv-school");
const cvYear = document.getElementById("cv-year");
const job = document.getElementById("job");
const company = document.getElementById("company");
const period = document.getElementById("period");
const description = document.getElementById("description");

const cvJob = document.getElementById("cv-job");
const cvCompany = document.getElementById("cv-company");
const cvPeriod = document.getElementById("cv-period");
const cvDescription = document.getElementById("cv-description");
const skills = document.getElementById("skills");
const cvSkills = document.getElementById("cv-skills");
const cvPreview = document.getElementById("cv-preview");


/* 2. Gérer le formulaire */

form.addEventListener("submit", function(event) {

    // Empêcher le rechargement de la page
    event.preventDefault();

    // Récupérer les informations saisies
    const nameValue = fullname.value.trim();
    if (nameValue === "") {
    alert("Veuillez saisir votre nom et prénom.");
    return;
    }
    const emailValue = email.value.trim();
    const phoneValue = phone.value.trim();
    const addressValue = address.value.trim();

    // Afficher les informations dans le CV
    cvName.textContent = nameValue || "Votre nom apparaîtra ici";
    cvEmail.textContent = emailValue || "Votre e-mail";
    cvPhone.textContent = phoneValue || "Votre téléphone";
    cvAddress.textContent = addressValue || "Votre adresse";
    cvProfile.textContent = profile.value;
    cvDiploma.textContent = diploma.value;
    cvSchool.textContent = school.value;
    cvYear.textContent = year.value;
    cvJob.textContent = job.value;
    cvCompany.textContent = company.value;
    cvPeriod.textContent = period.value;
    cvDescription.textContent = description.value;
    cvSkills.textContent = skills.value;


    /* 3. Afficher la photo */

    if (photo.files.length > 0) {

        const reader = new FileReader();

        reader.onload = function() {

            let cvPhoto = document.getElementById("cv-photo");

            // Créer l'image si elle n'existe pas
            if (!cvPhoto) {
                cvPhoto = document.createElement("img");
                cvPhoto.id = "cv-photo";
                cvPreview.prepend(cvPhoto);
            }

            cvPhoto.src = reader.result;
            cvPhoto.alt = "Photo du candidat";
        };

        reader.readAsDataURL(photo.files[0]);

    } else {

        // Supprimer la photo si aucune photo n'est sélectionnée
        const cvPhoto = document.getElementById("cv-photo");

        if (cvPhoto) {
            cvPhoto.remove();
        }
    }

});
// Imprimer le CV

const printBtn = document.getElementById("print-btn");

printBtn.addEventListener("click", function() {
    window.print();
});
// Réinitialiser le formulaire et le CV

const resetBtn = document.getElementById("reset-btn");

resetBtn.addEventListener("click", function() {

    cvName.textContent = "Votre nom apparaîtra ici";
    cvEmail.textContent = "Votre e-mail";
    cvPhone.textContent = "Votre téléphone";
    cvAddress.textContent = "Votre adresse";

    cvProfile.textContent = "";

    cvDiploma.textContent = "";
    cvSchool.textContent = "";
    cvYear.textContent = "";

    cvJob.textContent = "";
    cvCompany.textContent = "";
    cvPeriod.textContent = "";
    cvDescription.textContent = "";

    cvSkills.textContent = "";

    const cvPhoto = document.getElementById("cv-photo");

    if (cvPhoto) {
        cvPhoto.remove();
    }

});