function addTask(taskName) {
    let aika = new Date();
    let vuosi = aika.getFullYear();
    let kuukausi = aika.getMonth() + 1;
    let paiva = aika.getDate();
    let tunnit = aika.getHours();
    let minuutit = aika.getMinutes();
    if (minuutit < 10) {
        minuutit = "0" + minuutit;
    }
    let luontiaika = paiva + "." + kuukausi + "." + vuosi + " " + tunnit + ":" + minuutit;


    let task = {
        name: taskName,
        status: "Not Started" ,
        createdAt: luontiaika ,
        updatedAt: ""
    };
    tasks.push(task);

}