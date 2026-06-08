
    const darkModeBtn = document.getElementById("darkModeBtn");
    const myBtn = document.getElementById("myBtn");
    const myLabel = document.getElementById("myLabel");
    const min = 1;
    const max = 9;
    let randomNum;

    myBtn.onclick = function(){
        randomNum = Math.floor(Math.random()*max)+min;
        myLabel.textContent = randomNum;
    }



    darkModeBtn.onclick = function(){
        document.body.classList.toggle("dark-theme");
        if(document.body.classList.contains("dark-theme")){
            darkModeBtn.textContent = "☀️ Light Mode";
        } else {
        darkModeBtn.textContent = "🌙 Dark Mode";
    }
    }
