let currentDate = new Date();

function calculate(){
    let display = document.getElementById('display');
    let birthdate = new Date(document.getElementById('date').value + "T12:00:00");
    let day = birthdate.getDate();
    let month = birthdate.getMonth();
    let year = birthdate.getFullYear();

    let nYear = currentDate.getFullYear() - year;
    let nMonth = currentDate.getMonth() - month;
    let nDay = currentDate.getDate() - day;
    let html = '';

    if(nDay < 0){
        nMonth--;
        const lastMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 0);
        console.log(lastMonth.getDate()) // 28
        console.log(nDay)
        nDay += lastMonth.getDate();
    }

    if(nMonth < 0){
        nYear--;
        nMonth += 12;
    }
    const options = {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
    };

    const formattedBirthdate = birthdate.toLocaleDateString("en-US", options);

    html += `
                <p><strong>Your Birthdate: ${formattedBirthdate}</strong></p>
                <p><span>${nYear}</span> <br> Years</p>
                <p><span>${nMonth}</span> <br> Months</p>
                <p><span>${nDay}</span> <br> Days</p>
    `
    display.innerHTML = html;
}