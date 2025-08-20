setInterval(() => {
    const time = new Date();
    const hours = time.getHours();
    const minutes = time.getMinutes();
    const seconds = time.getSeconds();

    let gettime = hours + ':' + minutes + ':' + seconds;
    document.getElementById("clock").innerHTML = gettime;
}, 1000);
// This code sets a digital clock that updates every second, displaying the current time in the format "hours:minutes:seconds".


