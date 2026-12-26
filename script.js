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
let one = document.querySelector("#calcOne");
let two = document.querySelector("#calcTwo");
let three = document.querySelector("#calcThree");
let four = document.querySelector("#calcFour");
let five = document.querySelector("#calcFive");
let six = document.querySelector("#calcSix");
let seven = document.querySelector("#calcSeven");
let eight = document.querySelector("#calcEight");
let nine = document.querySelector("#calcNine");
let zero = document.querySelector("#calcZero");
let input = document.querySelector("#calcText");
let sqrt = document.querySelector("#calcSqrt");
let cubeRoot = document.querySelector("#calcCubeRt");
let square = document.querySelector("#calcSquare");
let cube = document.querySelector("#calcCube");
let plus = document.querySelector("#calcAdd");
let minus = document.querySelector("#calcSubtract");
let divide = document.querySelector("#calcDivide");
let multiply = document.querySelector("#calcMultiply");
let open = document.querySelector("#calcOpenParentheses");
let close = document.querySelector("#calcCloseParentheses");
let calculate = document.querySelector("#calcEnter");
let factorial = document.querySelector("#calcFactorial");
let numbers = document.querySelectorAll(".number");


function addNumExponent() {
    one.onclick = function(event) {
        event.preventDefault();
        input.value = "(" + input.value + ")" + "\u2071";
    }

    two.onclick = function(event) {
        event.preventDefault();
        input.value = "(" + input.value + ")" + "\u00B2";
    }

    three.onclick = function(event) {
        event.preventDefault();
        input.value = "(" + input.value + ")" + "\u00B3";
    }

    four.onclick = function(event) {
        event.preventDefault();
        input.value = "(" + input.value + ")" + "\u2074";
    }

    five.onclick = function(event) {
        event.preventDefault();
        input.value = "(" + input.value + ")" + "\u2075";
    }

    six.onclick = function(event) {
        event.preventDefault();
        input.value = "(" + input.value + ")" + "\u2076";
    }

    seven.onclick = function(event) {
        event.preventDefault();
        input.value = "(" + input.value + ")" + "\u2077";
    }

    eight.onclick = function(event) {
        event.preventDefault();
        input.value = "(" + input.value + ")" + "\u2078";
    }

    nine.onclick = function(event) {
        event.preventDefault();
        input.value = "(" + input.value  + ")" + "\u2079";
    }

    zero.onclick = function(event) {
        event.preventDefault();
        input.value = "(" + input.value + ")" + "\u2070";
    }
}
y_to_x.onclick = function(event) {
    event.preventDefault();
    changeExponent();
}

function changeExponent() {
    let last = input.value[input.value.length - 1]  
    if (last != "1" || last != "2" || last != "3" || last != "4" || last != "5" || last != "6" || last != "7" 
        || last != "8" || last != "9" || last != "0" )
    {
        addNumExponent();
    }
    else {
        input.value = input.value + 0;
    }
}


plus.onclick = function(event) {
    event.preventDefault();
    input.value = input.value + "+";
}

factorial.onclick = function(event) {
    event.preventDefault();
    input.value = input.value + "!";
    numbers.forEach(function(button) { // used ai to figure out how to add event listener since ive never done before
        button.addEventListener("click", function(event) {
            event.preventDefault();
            input.value = input.value + "x";
            factorial.onclick = function(event) {
            event.preventDefault();
            input.value = input.value + "!";
        }
        });
    });
        
       
}


minus.onclick = function(event) {
    event.preventDefault();
    input.value = input.value + "-";
}

divide.onclick = function(event) {
    event.preventDefault();
    input.value = input.value + "/";
}

multiply.onclick = function(event) {
    event.preventDefault();
    input.value = input.value + "x";
}

square.onclick = function(event) {
    event.preventDefault();
    input.value = "(" + input.value + ")" + "\u00B2"; 
}

cube.onclick = function(event) {
    event.preventDefault();
    input.value ="(" + input.value + ")" + "\u00B3";
}

cubeRoot.onclick = function(event) {
    event.preventDefault();
    input.value = "\u221B" + "(" + input.value + ")"; 
}

sqrt.onclick = function(event) {
    event.preventDefault();
    input.value = "\u221A" + "(" + input.value + ")";
}

one.onclick = function(event) {
    event.preventDefault();
    input.value = input.value + "1";
}

two.onclick = function(event) {
    event.preventDefault();
    input.value = input.value + "2";
}

three.onclick = function(event) {
    event.preventDefault();
    input.value = input.value + "3";
}

four.onclick = function(event) {
    event.preventDefault();
    input.value = input.value + "4";
}

five.onclick = function(event) {
    event.preventDefault();
    input.value = input.value + "5";
}

six.onclick = function(event) {
    event.preventDefault();
    input.value = input.value + "6";
}

seven.onclick = function(event) {
    event.preventDefault();
    input.value = input.value + "7";
}

eight.onclick = function(event) {
    event.preventDefault();
    input.value = input.value + "8";
}

nine.onclick = function(event) {
    event.preventDefault();
    input.value = input.value + "9";
}

zero.onclick = function(event) {
    event.preventDefault();
    input.value = input.value + "0";
}

clear.onclick = function(event) {
    event.preventDefault();
    input.value = "";   
}

second.onclick = function(event) {
    event.preventDefault();
    changeButtons();
}

open.onclick = function(event) {
    event.preventDefault();
    input.value = input.value + "(";
}

close.onclick = function(event) {
    event.preventDefault();
    input.value = input.value + ")";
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
let total = 1;
function factorialCall(num, total) {
    if (num < 0) {
        return undefined;
    }
    if (num == 0) {
        return total;
    }
    else {
        total = total * num;
        num--;
        return factorialCall(num, total);
    }
}

// Source - https://stackoverflow.com/a/175787
// Posted by Dan, modified by community. See post 'Timeline' for change history
// Retrieved 2026-12-26, License - CC BY-SA 4.0

function isNumeric(str) {
  if (typeof str != "string") return false // we only process strings!  
  return !isNaN(str) && // use type coercion to parse the _entirety_ of the string (`parseFloat` alone does not do this)...
         !isNaN(parseFloat(str)) // ...and ensure strings of whitespace fail
}
 
calculate.onclick = function(event) {
    event.preventDefault();
    input.value = input.value.replaceAll("x", "*");
    input.value = input.value.replaceAll("\u00B2", "**2");
    input.value = input.value.replaceAll("\u00B3", "**3");
    input.value = input.value.replaceAll("\u2074", "**4");
    input.value = input.value.replaceAll("\u2075", "**5");
    input.value = input.value.replaceAll("\u2076", "**6");
    input.value = input.value.replaceAll("\u2077", "**7");
    input.value = input.value.replaceAll("\u2078", "**8");
    input.value = input.value.replaceAll("\u2079", "**9");
    input.value = input.value.replaceAll("\u2070", "**0");
    input.value = input.value.replaceAll("\u221B", "Math.cbrt");
    input.value = input.value.replaceAll("\u221A", "Math.sqrt");
    let original = input.value;
    let number = "";
    let count = "1";
    for (let char of original) {
        if (isNumeric(char)) {
            let firstNum = original.indexOf(char);
            number+=char;
            for (let i = (firstNum + 1); i < (original.length - 1); i++) {
                if (isNumeric(original[i])) {
                    number+=original[i];
                }
                else if (original[i] == "!") {
                    if (count == 1) {
                        input.value = input.value.replace("(" + number + "!" + ")", "factorialCall(" + number + ", 1);");
                    }
                    alert(number);
                    number = "";
                    break;
                }
                else {
                    number = "";
                    break;
                }
            }
        }
        
    }
    input.value = eval(input.value);
}
