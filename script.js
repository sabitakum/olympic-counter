// setlnterval(()=>{
//     const currenTime=new DataTransfer.now();
//     const olympicTime=new Date(2028,6,14).getTime();

//     let timer = olympicTime-currenTime;

//     const day=Math.floor(timer/(1000*60*60*24));
//     timer %=(1000*60*60*24);

//     const hour =Math.floor(timer/(1000*60*60));
//     timer%=(1000*60*60);
   
//     const minute = Math.floor(timer/(1000*60));
//     timer%=(1000*60);

//     result.textContent =`Days:${day}Hours:${hour} 
//     Minutes:${minute}seconds:${second}`;
// },1000);

// Set Olympic date (example: July 26, 2026)


const olympicDate = new Date("July 26, 2026 00:00:00").getTime();

const timer = setInterval(function () {
    const now = new Date().getTime();
    const gap = olympicDate - now;

    if (gap < 0) {
        document.getElementById("result").innerHTML = "The Olympics have started!";
        clearInterval(timer);
        return;
    }

    const days = Math.floor(gap / (1000 * 60 * 60 * 24));
    const hours = Math.floor((gap / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((gap / (1000 * 60)) % 60);
    const seconds = Math.floor((gap / 1000) % 60);

    document.getElementById("result").innerHTML =
        days + "d " +
        hours + "h " +
        minutes + "m " +
        seconds + "s ";
}, 1000);

