//Funktio päivittää tehtävälistan (task list)
function refreshList() {
    let teksti ="";

    for (let i = 0; i < tasks.length; i++) {
        teksti += tasks[i].name + "<br/>";
        teksti += "Status: " + tasks[i].status + "<br/>";
        teksti += "Luontiajankohta: " + tasks[i].createdAt + "<br/>";
        teksti += "Muokkausajankohta: " + tasks[i].updatedAt + "<br/>";
        teksti += "<br/>";
    }
    return teksti;
}