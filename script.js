let theme = document.querySelector("#theme-button");
theme.onclick = function(event) {
    event.preventDefault();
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
let decimal = document.querySelector("#calcDecimal");
let y_root_x = document.querySelector("#calcYrootX")
let exponent = false;
let root = false;
let secondbut = true;
let done = false;

y_to_x.onclick = function(event) {
    event.preventDefault();
    let last = input.value[input.value.length - 1];
    if (isNumeric(last)) {
        exponent = true;
    }
    else {
        input.value = input.value + "0";
        exponent = true;
    }
}

y_root_x.onclick = function(event) {
    event.preventDefault();
    let last = input.value[input.value.length - 1];
    if (isNumeric(last)) {
        root = true;
    }
    else {
        input.value = input.value + "0";
        root = true;
    }
}
decimal.onclick = function(event) {
    event.preventDefault();
    input.value = input.value + ".";
}

sin.onclick = function(event) {
    event.preventDefault();
    if (secondbut == true) {
        input.value = "sin(" + eval(input.value) + ")";
    }
    else {
        input.value = "sin\u207B\u00B9(" + eval(input.value) + ")";
    }
    done = true;
}

cos.onclick = function(event) {
    event.preventDefault();
    if (secondbut == true) {
        input.value = "cos(" + eval(input.value) + ")";
    }
    else {
        input.value = "cos\u207B\u00B9(" + eval(input.value) + ")";
    }
    done = true;
}

tan.onclick = function(event) {
    event.preventDefault();
    if (secondbut == true) {
        input.value = "tan(" + eval(input.value) + ")";
    }
    else {
        input.value =  "tan\u207B\u00B9(" + eval(input.value) + ")";
    }
    done = true; 
}

plus.onclick = function(event) {
    event.preventDefault();
    input.value = input.value + "+";
}

factorial.onclick = function(event) {
    event.preventDefault();
    if (input.value) {
        input.value = input.value + "!"; 
    }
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

let exponents = ["\u2070", "\u00B9", "\u00B2", "\u00B3", "\u2074", "\u2075", "\u2076", "\u2077", "\u2078", "\u2079"];
let roots = [
    "",                  // 0 (unused)
    "\u00B9",      // 1: ¹√
    "\u00B2",      // 2: ²√
    "\u00B3",      // 3: ³√
    "\u2074",      // 4: ⁴√
    "\u2075",      // 5: ⁵√
    "\u2076",      // 6: ⁶√
    "\u2077",      // 7: ⁷√
    "\u2078",      // 8: ⁸√
    "\u2079"       // 9: ⁹√
]; // List was AI generated to retrieve the symbols that will be printed 

let rootval = "";
let check = 1;
numbers.forEach(function(button) { // used ai to figure out how to add event listener since ive never done before
    button.addEventListener("click", function(event) {
        event.preventDefault();
        if (exponent) {
            input.value = "(" + input.value + ")" + exponents[Number(button.textContent.trim())];
            exponent = false;
        }
        else if (root) {
            if (check == 1) {
                input.value =  roots[Number(button.textContent.trim())] + "\u221A" + "(" + input.value + ")";
                check++;
            }
            rootval+=button.textContent.trim();

        }
        else if (input.value[input.value.length - 1] == "!") {
            input.value = input.value + "x" + button.textContent.trim();
        }
        else {
            input.value = input.value + button.textContent.trim();
        }

    });
});

clear.onclick = function(event) {
    event.preventDefault();
    input.value = "";   
    exponent = false;
    done = false;
    root = false;

}


open.onclick = function(event) {
    event.preventDefault();
    input.value = input.value + "(";
}

close.onclick = function(event) {
    event.preventDefault();
    input.value = input.value + ")";
}


second.onclick = function(event) {
    event.preventDefault();
    if (secondbut && done == false) {
        y_to_x.textContent = "e\u02E3";
        sin.textContent = "sin\u207B\u00B9";
        cos.textContent = "cos\u207B\u00B9";
        tan.textContent = "tan\u207B\u00B9";
        sin.style.fontSize = "20px";
        cos.style.fontSize = "20px";
        tan.style.fontSize = "20px";
        secondbut = false;
        
    }

    else if (secondbut == false && done == false) {
        y_to_x.textContent = "y\u02E3";
        sin.textContent = "sin";
        cos.textContent = "cos";
        tan.textContent = "tan";
        sin.style.fontSize = "30px";
        cos.style.fontSize = "30px";
        tan.style.fontSize = "30px";
        secondbut=true;
    }
    else {

    }
}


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
    if (secondbut == true) {
        input.value = input.value.replaceAll("sin", "Math.sin");
        input.value = input.value.replaceAll("cos", "Math.cos");
        input.value = input.value.replaceAll("tan", "Math.tan");
    }
    else {
        input.value = input.value.replaceAll("tan\u207B\u00B9", "Math.atan");
        input.value = input.value.replaceAll("sin\u207B\u00B9", "Math.asin");
        input.value = input.value.replaceAll("cos\u207B\u00B9", "Math.acos");
    }
    input.value = input.value.replaceAll("x", " * ");
    input.value = input.value.replaceAll("\u00B9", "**1 ");
    input.value = input.value.replaceAll("\u00B2", "**2 ");
    input.value = input.value.replaceAll("\u00B3", "**3 ");
    input.value = input.value.replaceAll("\u2074", "**4 ");
    input.value = input.value.replaceAll("\u2075", "**5 ");
    input.value = input.value.replaceAll("\u2076", "**6 ");
    input.value = input.value.replaceAll("\u2077", "**7 ");
    input.value = input.value.replaceAll("\u2078", "**8 ");
    input.value = input.value.replaceAll("\u2079", "**9 ");
    input.value = input.value.replaceAll("\u2070", "**0 ");
    input.value = input.value.replaceAll("\u221B", "Math.cbrt");
    input.value = input.value.replaceAll("\u221A", "Math.sqrt");
    let original = input.value;
    let number = "";
    for (let char of original) {
        if (isNumeric(char)) {
            let firstNum = original.indexOf(char);
            number+=char;
            for (let i = (firstNum + 1); i < (original.length); i++) {
                if (isNumeric(original[i])) {
                    number+=original[i];
                }
                // else if (original[i] == ")") {
                //     if (original[firstNum - 1] == "\u221A") {
                //         input.value = input.value.replace("\u221A(" + number, "Math.pow(" + number + ", 1/" + rootval);
                //         number = "";
                //         break;
                //     }
                // } // incomplete
                else if (original[i] == "!") {
                    input.value = input.value.replace(number + "!", "factorialCall(" + number + ", 1)");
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
