const display = document.getElementById("display");

function showError(){
    display.value = "Error";
    setTimeout(() => {
        display.value = "";
    }, 1000);
}

function appendToDisplay(value){
    if(value === 'DEL'){
        display.value = display.value.slice(0, -1);
    } else {
        display.value += value;
    }
}

function clearDisplay(){
    display.value = "";
}

function calculate(){
    try{
        display.value = eval(display.value);
        if(display.value==="Infinity" || display.value==="-Infinity"){
            showError();
        }
    }
    catch{
        showError();
    }
}

function reciprocal(){
    try{
        let value = eval(display.value);
        if(value === 0){
            showError();
        } else {
            display.value = 1 / value;
        }
    }
    catch{
        showError();
    }
}

function square(){
    try{
        let value = eval(display.value);
        display.value = value * value;
    }
    catch{
        showError();
    }
}

function squareRoot(){
    try{
        let value = eval(display.value);
        if(value < 0){
            showError();
        } else {
            display.value = Math.sqrt(value);
        }
    }
    catch{
        showError();
    }
}