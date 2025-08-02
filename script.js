const apiKey = '76b5d53a-2130-4e1b-af48-46203bd7650a';

const depart = document.getElementById("depart");
const arrive = document.getElementById("arrive");
const arret = document.getElementById("arret");
const departDatalist = document.getElementById("departSuggestions");
const arriveDatalist = document.getElementById("arriveSuggestions");
const arretDatalist = document.getElementById("arretSuggestions");
const tbody = document.getElementById("body");
const tbody1 = document.getElementById("body1");
const tbody2 = document.getElementById("body2");
const head1 = document.getElementById("head1");
const head2 = document.getElementById("head2")
const head = document.getElementById("head");

/*CALCULER ITINERAIRE D'UN ARRET A UN AUTRE*/
async function afficherItineraire(index) {

    const url = `https://api.tisseo.fr/v2/journeys.json?departurePlace=${depart.value}&arrivalPlace=${arrive.value}&displayResultTable&lang=fr&key=${apiKey}`;

    try {
        const rep = await fetch(url);
        const data = await rep.json();

        tbody.innerHTML = '';
        head.innerHTML = '';

        const trhead = document.createElement('tr');
        const thhead = document.createElement('th');
        const thhead1 = document.createElement('th');
        const thhead2 = document.createElement('th');
        const thhead3 = document.createElement('th');
        thhead.innerText = "Info transport";
        thhead1.innerText = "Nom de la ligne";
        thhead2.innerText = "Nom des arrêts";
        thhead3.innerText = "Durée";

        trhead.appendChild(thhead);
        trhead.appendChild(thhead1);
        trhead.appendChild(thhead2);
        trhead.appendChild(thhead3);
        head.appendChild(trhead);

        
            const journey = data.routePlannerResult.journeys[index].journey;
            const chunks = journey.chunks;

            const trSep = document.createElement('tr');
            const tdSep = document.createElement('td');
            tdSep.colSpan = 4;
            tdSep.style.fontWeight = 'bold';
            tdSep.style.backgroundColor = '#e0e0e0';
            tdSep.textContent = `Itinéraire ${index + 1}`;
            trSep.appendChild(tdSep);
            tbody.appendChild(trSep);

            for (let j = 0; j < chunks.length; j++) {
                const chunk = chunks[j];

                const tr = document.createElement('tr');
                const tdArrivee = document.createElement('td');
                const tdTransport = document.createElement('td');
                const tdLigne = document.createElement('td');
                const tdDure = document.createElement('td');

                // On ne veut afficher que les chunks de type 'service' (transport réel) et ne pas prendre en compte les les chunk.service non définit
                if (chunk.service != undefined) {

                    let html = "";
                    tdTransport.textContent = chunk.service.destinationStop.line.transportMode.name;

                    switch (chunk.service.destinationStop.line.transportMode.name) {
                        case "métro":
                            html += '<i class="fa-solid fa-train-subway" style="color: rgb' + chunk.service.destinationStop.line.color + '"></i><br>'
                            break;
                        case "bus":
                            html += '<i class="fa-solid fa-bus" style="color: rgb' + chunk.service.destinationStop.line.color + '"></i><br>';
                            break;
                        case "tramway":
                            html += '<i class="fa-solid fa-t" style="color: rgb' + chunk.service.destinationStop.line.color + '"></i><br>';
                            break;
                        case "linéo":
                            html += '<i class="fa-solid fa-l" style="color: rgb' + chunk.service.destinationStop.line.color + '"></i><br>';
                            break;
                        case "téléphérique":
                            html += '<i class="fa-solid fa-train-tram" style="color: rgb' + chunk.service.destinationStop.line.color + '"></i><br>';
                            break;
                    }
                    html += chunk.service.destinationStop.line.shortName;
                    tdTransport.innerHTML = html;

                    tdLigne.textContent = chunk.service.destinationStop.name;

                    tdDure.textContent = chunk.service.duration;

                } else if (chunk.stop != undefined) {

                    tdTransport.textContent = "";
                    tdLigne.textContent = "";
                    tdArrivee.textContent = chunk.stop.name;
                    tdDure.textContent = "";
                }
                tr.appendChild(tdTransport);
                tr.appendChild(tdLigne);
                tr.appendChild(tdArrivee);
                tr.appendChild(tdDure);
                tbody.appendChild(tr);
            }
        
    } catch (error) {
        console.error(error);
        alert("Erreur lors de la récupération des infos complémentaire de l'itinéraire");
    }
}



/*RECUPERER NOM DES ARRETS*/
async function getArrets() {

    const url = `https://api.tisseo.fr/v2/stop_points.json?&lang=fr&key=${apiKey}`;

    try {
        const rep = await fetch(url);
        const data = await rep.json();
        departDatalist.innerHTML = '';
        arriveDatalist.innerHTML = '';
        let arrets = [];
        if (data.physicalStops && data.physicalStops.physicalStop) {
            arrets = data.physicalStops.physicalStop;
        }

        const nomsAjoutes = new Set();
        arrets.forEach(arret => {
            const nom = arret.name;

            if (!nomsAjoutes.has(nom)) {
                nomsAjoutes.add(nom);

                const option1 = document.createElement('option');
                option1.value = nom;
                departDatalist.appendChild(option1);

                const option2 = document.createElement('option');
                option2.value = nom;
                arriveDatalist.appendChild(option2);
            }
        });

    } catch {
        alert("erreur lors de l'affichage des arrêts");
    }
}

getArrets();

async function getItineraire() {

    const url = `https://api.tisseo.fr/v2/journeys.json?departurePlace=${depart.value}&arrivalPlace=${arrive.value}&displayResultTable&lang=fr&key=${apiKey}`;

    try {
        const rep = await fetch(url);
        const data = await rep.json();
        tbody1.innerHTML = '';
        head1.innerHTML = '';

        const trhead = document.createElement('tr');
        const thhead = document.createElement('th');
        const thhead1 = document.createElement('th');
        const thhead2 = document.createElement('th');
        const thhead3 = document.createElement('th');
        thhead.innerText = "Horaire de depart";
        thhead1.innerText = "Horaire d'arrivé";
        thhead2.innerText = "Durée du trajet";
        thhead3.innerText = "Plus d'infos";

        trhead.appendChild(thhead);
        trhead.appendChild(thhead1);
        trhead.appendChild(thhead2);
        trhead.appendChild(thhead3);
        head1.appendChild(trhead);

        for (let i = 0; i < data.routePlannerResult.journeys.length; i++) {
            const journey = data.routePlannerResult.journeys[i].journey;
            const chunks = journey.chunks;

            const trSep = document.createElement('tr');
            const tdSep = document.createElement('td');
            tdSep.colSpan = 4;
            tdSep.style.fontWeight = 'bold';
            tdSep.style.backgroundColor = '#e0e0e0';
            tdSep.textContent = `Itinéraire ${i + 1}`;
            trSep.appendChild(tdSep);
            tbody1.appendChild(trSep);

            const tr = document.createElement('tr');
            const tdHoraireD = document.createElement('td');
            const tdHoraireA = document.createElement('td');
            const tdDuree = document.createElement('td');
            const tdInfo = document.createElement('td');


            tdHoraireD.textContent = journey.departureDateTime;
            tdHoraireA.textContent = journey.arrivalDateTime;
            tdDuree.textContent = journey.duration;

            /*BOUTON PLUS D'INFOS*/
            const btn = document.createElement('button');
            btn.textContent = '+';
            btn.className = 'btn-plus-info';
            btn.addEventListener('click', async () => {
                if (depart.value.trim() !== "" && arrive.value.trim() !== "") {
                    await afficherItineraire(i);
                } else {
                    alert("Erreur ouverture + d'infos");
                }
            });
            tdInfo.appendChild(btn);

            tr.appendChild(tdHoraireD);
            tr.appendChild(tdHoraireA);
            tr.appendChild(tdDuree);
            tr.appendChild(tdInfo);
            tbody1.appendChild(tr);
        };
    } catch {
        alert("Erreur lors de la récupération de l'itinéraire");
    }
}
/*BOUTON  VOIR LES ITINERAIRES*/
const boutton1 = document.getElementById('boutton1').addEventListener('click', async function(e) {
    if (depart.value.trim() !== "" && arrive.value.trim() !== "") {
        await getItineraire();
    } else
        alert("Erreur, veuillez rentrer une adresse de départ et une d'arrivé");
});

/*BOUTON RELOAD PAGE*/
document.getElementById("btnRefresh").addEventListener("click", function() {
    location.reload();
});

async function afficherHoraire(){

    const url =`https://api.tisseo.fr/v2/stops_schedules.json?stopAreaId=${arret.getAttribute("stop_area_id")}&lang=fr&key=${apiKey}`;
    
    const reponse = await fetch(url);
    const data = await reponse.json();

        tbody2.innerHTML = '';
        head2.innerHTML = '';

        const trhead = document.createElement('tr');
        const thhead = document.createElement('th');
        const thhead1 = document.createElement('th');
        thhead.innerText = "Horaire de passage";
        thhead1.innerText = "Info ligne";
        trhead.appendChild(thhead);
        trhead.appendChild(thhead1);
        head2.appendChild(trhead);

    for (let i = 0; i < data.departures.departure.length; i++) {
        const departure = data.departures.departure[i];

        const tr = document.createElement('tr');
        const tdHoraire = document.createElement('td');
        const tdInfo = document.createElement('td');
        const color = departure.line.bgXmlColor
;
        const info = departure.line.shortName;
        tdInfo.innerHTML = `<span style="background-color: ${color}; padding: 2px 5px; border-radius: 3px;">${info}</span>`;
        tdHoraire.textContent = departure.dateTime;

        tr.appendChild(tdHoraire);
        tr.appendChild(tdInfo);
        tbody2.appendChild(tr);
    }
}
const btnHoraire = document.getElementById('btnHoraire').addEventListener('click', async function(e) {
    if (arret.value.trim() !== "") {
        
        await afficherHoraire();
    } else
        alert("Erreur, veuillez rentrer un arrêt");
});

/*RAJOUTER AREA ID EN ATTRIBUT DANS LES OPTIONS DE MA DATALIST*/
arret.addEventListener("input",()=> {
   
    let opts = arretDatalist.children;
    for (let i = 0; i < opts.length; i++) {
      if (opts[i].value === arret.value) {

        arret.setAttribute("stop_area_id",opts[i].getAttribute("stop_area_id"));
        break;
      }
    }
});


async function getArret() {

    const url = `https://api.tisseo.fr/v2/stop_areas.json?&lang=fr&key=${apiKey}`;

    try {
        const rep = await fetch(url);
        const data = await rep.json();
        arretDatalist.innerHTML = '';
        let arret = [];
        if (data.stopAreas && data.stopAreas.stopArea) {
            arret = data.stopAreas.stopArea;
        }

        arret.forEach(ligne => {
            const nom = ligne.name;
            const nom1 = ligne.cityName;
            const option = document.createElement('option');
            option.value = `${nom}, ${nom1}`;
            option.setAttribute("stop_area_id",ligne.id);
            arretDatalist.appendChild(option);
            
        });

    } catch {
        alert("erreur lors de l'affichage des arrêt");
    }
}
getArret();



async function afficherMap () {

    const url = `https://api.tisseo.fr/v2/lines.json?displayGeometry=1&lang=fr&key=${apiKey}`;

    const reponse = await fetch(url);
    const data = await reponse.json();
    console.log(data);

    const toulouse = {
    lat: 43.604652, 
    lng: 1.444209
    }
    const zoomLevel = 14;

    const map = L.map('map').setView([toulouse.lat, toulouse.lng], zoomLevel)
    const mapLayer = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
})
mapLayer.addTo(map);

    for (let i = 0; i < data.lines.line.length; i++) {
    const trajet = data.lines.line[i];
    const popUp = data.lines.line[i].name;
    const lignes = data.lines.line[i].shortName;
        for (let j = 0; j < trajet.geometry.length; j++) {
        const geometre = trajet.geometry[j].wkt;           
        
        // Convertir WKT en tableau de [lat, lng]
        const latlngs = wktToLatLngArray(geometre);
        console.log(latlngs);
            // Afficher la ligne sur la carte
            const colorTrajet = data.lines.line[i].bgXmlColor;

            const polyline = L.polyline(latlngs, { color: colorTrajet, weight: 2 }).addTo(map);
            polyline.bindPopup('Ligne:'+' '+ lignes + ' ' + popUp);

            // Centrer la carte sur la ligne
            map.fitBounds(polyline.getBounds());
            }
        }
    }

const bouttonCarte = document.getElementById('bouttonCarte').addEventListener('click', async function(e) {
        await afficherMap();
});

function wktToLatLngArray(wkt) {
    const coords = wkt
        .replace("LINESTRING(", "")
        .replace(")", "")
        .split(",")
        .map(pair => {
            const [lng, lat] = pair.trim().split(" ").map(Number);
            return [lat, lng]; // Leaflet attend [lat, lng]
        })
    .filter(([lat, lng]) => !isNaN(lat) && !isNaN(lng)); // ⬅️ filtre ici car Index[0] etait NaN
    return coords;

}

