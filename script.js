let theme = document.querySelector("#theme-button");
theme.onclick = function(event) {
    alert("Coming Soon!");
}

let second = document.querySelector("#second");
let y_to_x = document.querySelector("#calcYtoX");
let sin = document.querySelector("#calcSin");
let cos = document.querySelector("#calcCos");
let tan = document.querySelector("#calcTan");
let clear = document.querySelector("#calcClear");

second.onclick = function(event) {
    event.preventDefault();
    changeButtons();
}

clear.onclick = function(event) {
    event.preventDefault();
    let input = document.querySelector("#calcText");
    input.value = "";   
}

function changeButtons() {
    second.onclick = function(event) {
        event.preventDefault();
        y_to_x.id = "e_to_x";
        sin.id = "inSin";
        cos.id = "inCos";
        tan.id = "inTan";
        second.id = "first";
        e_to_x.textContent = "e\u02E3";
        inSin.textContent = "sin\u207B\u00B9";
        inCos.textContent = "cos\u207B\u00B9";
        inTan.textContent = "tan\u207B\u00B9";
        inSin.style.fontSize = "20px";
        inCos.style.fontSize = "20px";
        inTan.style.fontSize = "20px";
        let first = document.querySelector("#first");
        first.onclick = function(event) {
            event.preventDefault();
            e_to_x.id = "calcYtoX";
            inSin.id = "calcSin";
            inCos.id = "calcCos";
            inTan.id = "calcTan";
            first.id = "second";
            calcYtoX.textContent = "y\u02E3";
            calcSin.textContent = "sin";
            calcCos.textContent = "cos";
            calcTan.textContent = "tan";
            calcSin.style.fontSize = "30px";
            calcCos.style.fontSize = "30px";
            calcTan.style.fontSize = "30px";
            changeButtons();
        }
    }
}