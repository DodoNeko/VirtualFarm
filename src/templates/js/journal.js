document.addEventListener('DOMContentLoaded', async () => {
    const token = localStorage.getItem("token");
    if (!token) {
        return;
    }

    const response = await fetch("/api/profile/", {
        method: "GET",
        headers: {
            Authorization: `Bearer ${token}`
        },
    });

    const data = await response.json();
    if (response.ok) {
        if (data.results.length > 0) {
            document.getElementById('journalNoEntries').classList.add('d-none');
            document.getElementById('journalContent').classList.remove('d-none');
            showNotes(data.results[0].plantNumber);
        } 
    }
    console.log(data);
});

function showNotes(id) {
    console.log(id);
    const plant = _PLANTS.find(p => p.id == id);
    document.getElementById('plantName').innerHTML = id + ". " + plant.name;
    document.getElementById('plantDesc').innerHTML = "";
    document.getElementById('plantSoil').innerHTML = _SOILS[plant.soilNumber];
    document.getElementById('plantBiome').innerHTML = _BIOMES[plant.biomeNumber];
    document.getElementById('plantPhases').innerHTML = plant.growthPlan[0].phases.join('->');
    document.getElementById('plantWatering').innerHTML = plant.growthPlan[0].watering.join('->');
    document.getElementById('plantStats').innerHTML = plant.diceMultiplier + "d" + plant.dice + "+" + plant.bonus;
}