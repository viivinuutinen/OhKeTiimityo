function updateTask(taskName, newStatus) {

    for (let i = 0; i < tasks.length; i++) {
        if (tasks[i].name === taskName) {
            let aika = new Date();
            let vuosi = aika.getFullYear();
            let kuukausi = aika.getMonth() + 1;
            let paiva = aika.getDate();
            let tunnit = aika.getHours();
            let minuutit = aika.getMinutes();

            if (minuutit < 10) {
                minuutit = "0" + minuutit;
            }
            let paivitysaika = paiva + "." + kuukausi + "." + vuosi + " " + tunnit + ":" + minuutit

            tasks[i].status = newStatus
            tasks[i].updatedAt = paivitysaika;

            break;
        }
    }
}