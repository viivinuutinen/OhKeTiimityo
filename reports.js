function showSummary() {

    let notStarted = 0;
    let inProgress = 0;
    let done = 0;

    for (let i = 0; i < tasks.length; i++) {

        if (tasks[i].status === "Not Started") {
            notStarted++;
        }

        if (tasks[i].status === "In Progress") {
            inProgress++;
        }

        if (tasks[i].status === "Done") {
            done++;
        }
    }

    let yhteensa = tasks.length;
    let teksti = "";

    if (yhteensa > 0) {

        if ((notStarted / yhteensa) > 0.5) {
            teksti = "Sinulla on liikaa tekemättömiä tehtäviä";
        }
        else if ((done / yhteensa) > 0.8) {
            teksti = "Olet ollut ahkera";
        }
        else {
            teksti = "Mukavasti menee";
        }
    }

    document.getElementById("reportArea").innerHTML =
        "Not Started: " + notStarted + "<br>" +
        "In Progress: " + inProgress + "<br>" +
        "Done: " + done + "<br><br>" +
        teksti;
}