// Basic Calculator

function appendValue(value){
    document.getElementById("display").value += value;
}

function clearDisplay(){
    document.getElementById("display").value = "";
}

function calculate(){
    try{
        let result = eval(document.getElementById("display").value);
        document.getElementById("display").value = result;
    }
    catch{
        alert("Invalid Expression");
    }
}

// Scientific Functions

function scientific(operation){

    let value = parseFloat(document.getElementById("sciInput").value);

    if(isNaN(value)){
        alert("Please enter a valid number");
        return;
    }

    let result;

    switch(operation){

        case "sin":
            result = Math.sin(value);
            break;

        case "cos":
            result = Math.cos(value);
            break;

        case "tan":
            result = Math.tan(value);
            break;

        case "log":
            result = Math.log10(value);
            break;

        case "sqrt":
            result = Math.sqrt(value);
            break;

        case "square":
            result = value * value;
            break;
    }

    document.getElementById("sciResult").innerText =
        "Result: " + result;
}

// Unit Converter

function convert(){

    let value = parseFloat(document.getElementById("convertInput").value);

    let type = document.getElementById("conversionType").value;

    let result;

    switch(type){

        case "cm-inch":
            result = value / 2.54;
            break;

        case "inch-cm":
            result = value * 2.54;
            break;

        case "kg-pound":
            result = value * 2.20462;
            break;

        case "pound-kg":
            result = value / 2.20462;
            break;

        case "c-f":
            result = (value * 9/5) + 32;
            break;

        case "f-c":
            result = (value - 32) * 5/9;
            break;
    }

    document.getElementById("convertResult").innerText =
        "Converted Value: " + result.toFixed(2);
}