const formulaire = document.querySelector("#recherche");
const champ = document.querySelector("#ville");
const message = document.querySelector("#message");
const meteo = document.querySelector("#meteo");

formulaire.addEventListener("submit", async (event) => {

    event.preventDefault();

   const ville = champ.value.trim();

// Vérifier si le champ est vide
if (ville === "") {
    message.textContent = "Veuillez saisir une ville !";
    return;
}

message.textContent = "Recherche de la météo en cours...";

    try {

        // 1. Rechercher les coordonnées de la ville
        const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(ville)}&count=1&language=fr`;

        const reponse = await fetch(url);
        const donnees = await reponse.json();

        console.log(donnees);

        if (!donnees.results || donnees.results.length === 0) {
            message.textContent = "Ville introuvable !";
            meteo.innerHTML = "";
            return;
        }

        // 2. Récupérer les coordonnées
        const latitude = donnees.results[0].latitude;
        const longitude = donnees.results[0].longitude;
        const nomVille = donnees.results[0].name;

        message.textContent = "Ville trouvée : " + nomVille;

        // 3. Demander les données météorologiques
       
const urlMeteo = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code,is_day&timezone=auto`;

        const reponseMeteo = await fetch(urlMeteo);
        const donneesMeteo = await reponseMeteo.json();

        console.log(donneesMeteo);

        // 4. Récupérer les informations météo
        const temperature = donneesMeteo.current.temperature_2m;
        const humidite = donneesMeteo.current.relative_humidity_2m;
        const vent = donneesMeteo.current.wind_speed_10m;

const codeMeteo = donneesMeteo.current.weather_code;
const jour = donneesMeteo.current.is_day;

let icone = "";
let description = "";
let classe = "";

// Reconnaître les conditions météo

if (codeMeteo === 0) {
    icone = jour ? "☀️" : "🌙";
    description = jour ? "Ciel dégagé" : "Nuit dégagée";
    classe = jour ? "soleil" : "nuit";
}
else if (codeMeteo === 1 || codeMeteo === 2) {
    icone = "🌤️";
    description = "Partiellement nuageux";
    classe = "nuages";
}
else if (codeMeteo === 3 || codeMeteo === 45 || codeMeteo === 48) {
    icone = "☁️";
    description = "Nuageux";
    classe = "nuages";
}
else if (codeMeteo >= 51 && codeMeteo <= 67) {
    icone = "🌧️";
    description = "Bruine ou pluie";
    classe = "pluie";
}
else if (codeMeteo >= 71 && codeMeteo <= 77) {
    icone = "❄️";
    description = "Neige";
    classe = "neige";
}
else if (codeMeteo >= 80 && codeMeteo <= 82) {
    icone = "🌧️";
    description = "Averses";
    classe = "pluie";
}
else if (codeMeteo >= 85 && codeMeteo <= 86) {
    icone = "❄️";
    description = "Averses de neige";
    classe = "neige";
}
else if (codeMeteo >= 95 && codeMeteo <= 99) {
    icone = "⛈️";
    description = "Orage";
    classe = "pluie";
}
else {
    icone = "🌡️";
    description = "Conditions météo inconnues";
    classe = "nuages";
}

// Changer le fond automatiquement

document.body.classList.remove(
    "soleil", "nuages", "pluie", "neige", "nuit"
);

document.body.classList.add(classe);


meteo.innerHTML = `
    <h2>${nomVille}</h2>

    <div class="icone-meteo">${icone}</div>

    <p class="description">${description}</p>

    <h1>${temperature} °C</h1>

    <p>💧 Humidité : ${humidite} %</p>

    <p>💨 Vent : ${vent} km/h</p>
`;

    } catch (erreur) {
        message.textContent = "Erreur de connexion. Réessayez !";
        console.log(erreur);
    }

});

