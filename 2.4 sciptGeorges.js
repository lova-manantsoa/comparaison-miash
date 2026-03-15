const req = new XMLHttpRequest();
req.open("GET", "https://data.enseignementsup-recherche.gouv.fr/api/explore/v2.1/catalog/datasets/fr-esr-principaux-diplomes-et-formations-prepares-etablissements-publics/records?where=(etablissement_id_uai=%220311383K%22%20OR%20etablissement_id_uai=%220383546Y%22)%20AND%20diplom=%222300031%22%20AND%20niveau_lib=%222%C3%A8me%20ann%C3%A9e%22&order_by=annee_universitaire%20ASC&limit=40");

req.onreadystatechange = function() {
    if (req.readyState == 4 && req.status == 200) {
        const donnees = JSON.parse(req.responseText);

        const labels = [];
        const effectifsUT2J = [];
        const effectifsGrenoble = [];

        for (const result of donnees.results) {
            if (result.etablissement_id_uai[0] == "0311383K") {
                labels.push(result.annee_universitaire);
                effectifsUT2J.push(result.effectif_sans_cpge);
            } else {
                effectifsGrenoble.push(result.effectif_sans_cpge);
            }
        }

        const data = {
            labels: labels,
            datasets: [{
                label: "L2 MIASHS - UT2J",
                backgroundColor: 'rgb(0, 199, 193)',
                borderColor: 'rgb(0, 199, 193)',
                data: effectifsUT2J
            },
            {
                label: "L2 MIASHS - Université Grenoble Alpes",
                backgroundColor: 'rgb(255, 159, 64)',
                borderColor: 'rgb(255, 159, 64)',
                data: effectifsGrenoble
            }]
        };

        const config = {
            type: 'line',
            data: data,
            options: {}
        };

        const myChart3 = new Chart(
            document.querySelector('#myChart3'),
            config
        );
    }
};

req.send();