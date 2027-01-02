let theme = document.querySelector("#theme-button");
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
let y_root_x = document.querySelector("#calcYrootX");
let themeCard = document.querySelector("#themes");
let last;
let count = 0;
let exponent = false;
let root = false;
let secondbut = true;
let done = false;
themeCard.style.visibility = "hidden";

theme.onclick = function(event) {
    event.preventDefault();
    if (themeCard.style.visibility == "visible") {
        themeCard.style.visibility = "hidden";
    }
    else {
        themeCard.style.visibility = "visible";
    }
    
    
}

y_to_x.onclick = function(event) {
    event.preventDefault();
    last = input.value[input.value.length - 1];
    more = false;
    if (y_to_x.textContent == "e\u02E3") {
        if (isNumeric(last)) {
            input.value = input.value + "x" + 2.71828;
        }
        else {
            input.value = input.value + 2.71828;
        }
        exponent = true;
    }
    else {
        if (isNumeric(last) || last == ")" || last == "(" || powers.includes(last)) {
            exponent = true;
        }
        else {
            input.value = input.value + "0";
            exponent = true;
        }
    }
    done = true;
    root = false;
    extra = false;
}

y_root_x.onclick = function(event) {
    event.preventDefault();
    check = 0;
    more = false;
    last = input.value[input.value.length - 1];
    if (isNumeric(last) || last == ")") {
        root = true;
    }
    else {
        input.value = input.value + "0";
        root = true;
    }
    done = true;
    exponent = false;
    extra = false;
}


decimal.onclick = function(event) {
    event.preventDefault();
    more = false;
    last = input.value[input.value.length - 1];
    if (last != "." && input.value) {
        input.value = input.value + ".";
        done = true;
        exponent = false;
        root = false;
        extra = false;
    }

}

sin.onclick = function(event) {
    event.preventDefault();
    more = false;
    if (input.value) {
        if (secondbut == true) {
            input.value = "sin(" + eval(input.value) + ")";
        }
        else {
            input.value = "sin\u207B\u00B9(" + eval(input.value) + ")";
        }
        done = true;
        exponent = false;
        root = false;
        extra = false;
    }
}

cos.onclick = function(event) {
    event.preventDefault();
    more = false;
    if (input.value) {
        if (secondbut == true) {
            input.value = "cos(" + eval(input.value) + ")";
        }
        else {
            input.value = "cos\u207B\u00B9(" + eval(input.value) + ")";
        }
        done = true;
        exponent = false;
        extra = false;
    }
}

tan.onclick = function(event) {
    event.preventDefault();
    more = false;
    if (input.value) {
        if (secondbut == true) {
            input.value = "tan(" + eval(input.value) + ")";
        }
        else {
            input.value =  "tan\u207B\u00B9(" + eval(input.value) + ")";
        }
        done = true; 
        exponent = false;
        root = false;
        extra = false;
    }
}

plus.onclick = function(event) {
    event.preventDefault();
    last = input.value[input.value.length - 1];
    if (input.value && last != "+") {
        more = false;
        input.value = input.value + "+";
        exponent = false;
        done = false;
        root = false;
        extra = false;
    }
}

factorial.onclick = function(event) {
    event.preventDefault();
    more = false;
    last = input.value[input.value.length -1];
    if (input.value && isNumeric(last)) {
        input.value = input.value + "!"; 
        exponent = false;
        done = false;
        root = false;
        extra = false;
    }
}


minus.onclick = function(event) {
    event.preventDefault();
    last = input.value[input.value.length -1];
    if (last != "-") {
        more = false;
        input.value = input.value + "-";
        exponent = false;
        done = false;
        root = false;
        extra = false;
    }
}

divide.onclick = function(event) {
    event.preventDefault();
    last = input.value[input.value.length - 1];
    if (input.value && last != "/") {
        more = false;
        input.value = input.value + "/";
        exponent = false;
        done = false;
        root = false;
        extra = false;
    }
}

multiply.onclick = function(event) {
    event.preventDefault();
    last = input.value[input.value.length - 1];
    if (input.value && last != "x") {
        more = false;
        input.value = input.value + "x";
        exponent = false;
        done = false;
        root = false;
        extra = false;
    }
}

square.onclick = function(event) {
    event.preventDefault();
    more = false;
    last = input.value[input.value.length - 1];
    if (input.value && isNumeric(last)) {
        first = input.value.substring(0, (input.value.length - recent.length));
        if (count == 1) {
            input.value = "(" + input.value + ")" + "\u00B2"; 
        }
        else {
            input.value = first + "(" + recent + ")" + "\u00B2";
        }
        exponent = true;
        done = false;
        root = false;
        extra = false;
    }
}

cube.onclick = function(event) {
    event.preventDefault();
    more = false;
    last = input.value[input.value.length - 1]; 
    if (input.value && isNumeric(last)) {
        first = input.value.substring(0, (input.value.length - recent.length));
        if (count == 1) {
            input.value = "(" + input.value + ")" + "\u00B3";
        }
        else {
            input.value = first + "(" + recent + ")" + "\u00B3";
        }
        exponent = true;
        done = false;
        root = false;
        extra = false;
    }
}

let first; 
cubeRoot.onclick = function(event) {
    event.preventDefault();
    more = false;
    last = input.value[input.value.length - 1];
    if (input.value && isNumeric(last)) {
        first = input.value.substring(0, (input.value.length - recent.length));
        if (count == 1) {
            input.value = "\u00B3" + "\u221A" + "(" + input.value + ")"; 
        }
        else {
            input.value = first + "\u00B3" + "\u221A" + "(" + recent + ")"; 
        }
        root = true;
        exponent = false;
        done = false;
        extra = false;
    }
}

sqrt.onclick = function(event) {
    event.preventDefault();
    more = false;
    last = input.value[input.value.length - 1];
    if (input.value && isNumeric(last)) {
        first = input.value.substring(0, (input.value.length - recent.length));
        if (count == 1) {
            input.value = "\u00B2" + "\u221A" + "(" + input.value + ")";
        }
        else {
            input.value = first + "\u00B2" + "\u221A" + "(" + recent + ")";
        }
        root = true;
        exponent = false;
        done = false;
        more = false;
        extra = false;
    }
    
}

let exponents = {
    "\u2070": "0",  
    "\u00B9": "1",
    "\u00B2": "2", 
    "\u00B3": "3",
    "\u2074": "4",
    "\u2075": "5", 
    "\u2076": "6",
    "\u2077": "7",
    "\u2078": "8",
    "\u2079": "9"
}; // The paths to the exponent symbols were located with the help of AI.

let check = 0;
let more = false;
let recent = "";
let integer; 
let extra = false;
let powers = Object.keys(exponents);
numbers.forEach(function(button) { // used ai to figure out how to add event listener since ive never done before
    button.addEventListener("click", function(event) {
        event.preventDefault();
        if (extra == false) {
            recent = "";
            count++;
            extra = true;
            recent += button.textContent.trim();
        }
        else {
            recent += button.textContent.trim();
        }
        
        if (exponent) {
            if (more == false) {
                input.value = "(" + input.value + ")" + powers[Number(button.textContent.trim())];
                more = true;
            }
            else {
                input.value = input.value + powers[Number(button.textContent.trim())];
            }   
        }
        else if (root) {
            if (check == 0) {
                input.value = powers[Number(button.textContent.trim())] + "\u221A" + "(" + input.value + ")";
                first = powers[Number(button.textContent.trim())];
                check++;
            }
            else {
                input.value = input.value.substring(0, check)
                + powers[Number(button.textContent.trim())] +
                input.value.substring(check);
                check++;
            }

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
    check=0;
    count = 0;
    exponent = false;
    done = false;
    root = false;
    more = false;
    extra = false;
}

let symbols = ["+", "-", "/", "x"];

open.onclick = function(event) {
    event.preventDefault();
    last = input.value[input.value - 1];
    if (symbols.includes(last) || input.value == "") {
        input.value = input.value + "(";
        exponent = false;
        done = false;
        root = false;
        more = false;
        extra = false;  
    }
    else {

    }  
}

let allowable;
let iteration; 
let checked = false;

close.onclick = function(event) {
    event.preventDefault();
    allowable = 0;
    iteration = 1;
    exponent = false;
    done = false;
    root = false;
    more = false;
    extra = false;
    if (checked == false) {
        for (let ind = input.value.length; ind > input.value.length; ind--) {
            if (isNumeric(input.value[ind]) && iteration == 1) {
                continue;
            }
            else if (isNumeric(input.value[ind] && iteration > 1)) {
                break;
            }
            if (input.value[ind] == "(") {
                allowable++;
                iteration++;
            }
            checked = true;
        }
    }
    else {
        for (allowable; allowable > 0; allowable--) {
            input.value = input.value + ")";
        }
    }
    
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
    if (input.value) {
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
        let original = input.value;
        let number = "";
        let power;
        let real;
        for (let position = 0; position < original.length; position++) {/* AI suggested replacement to allow tracking of the position
                                                                        this allows the function to calculate equations that are seperated 
                                                                        by a plus sign or different operators without having the wrong index.
                                                                        */
            let char = original[position]; 
            if (isNumeric(char) || char == "." || char == "-")  {
                number = "";
                let firstNum = position; // AI suggested 
                number+=char;
                for (let i = (firstNum + 1); i < (original.length); i++) {
                    if (isNumeric(original[i]) || original[i] == "." || original[i] == "-") {
                        number+=original[i];
                    }
                    else if (
                        powers.includes(original[i+1]) &&
                        original[i+2] != "\u221A"
                    ) { // AI suggested conditional. && part was added because certain equations couldn't be calculated and recognized properly.
                        power = "";
                        real = "";
                        for (let idx = (i+1); idx < original.length; idx++ ) {
                            if (powers.includes(original[idx])) {
                                power+=original[idx];
                            }
                            else {
                                break;
                            }
                        }
                        for (num of power) {
                            num = exponents[num];
                            real += num;
                        }
                        if (power) {
                            input.value = input.value.replace("(" + number + ")" + power, number + "**" + real)
                        }
                        real = "";
                        power = "";
                    }
                    else if (original[i] == "!") {
                        input.value = input.value.replace(number + "!", "factorialCall(" + number + ", 1)");
                        number = "";
                        break;
                    }
                    else if (original[i] == "+" || original[i] == "-" || original[i] == "/" || original[i] == "x") {
                        break;
                    }
                }
                continue;
            }
            else if (powers.includes(char)) {
                number = ""; // AI suggested fix 
                let firstPow = original.indexOf(char);
                power = "";
                real = "";
                power+=char;
                for (let i = (firstPow + 1); i < (original.length); i++) {
                    if (powers.includes(original[i])) {
                        power+=original[i];
                    }
                    else if (isNumeric(original[i]) || original[i] == "." || original[i] == "-") {
                            for (let idx = i ; idx < original.length; idx++) { 
                                if (isNumeric(original[idx]) || original[idx] == "." || original[idx] == "-") {
                                    number+=original[idx];
                                }
                                else {
                                    break;
                                }
                            }
                            for (num of power) {
                                num = exponents[num];
                                real += num;
                            }
                            if (original.includes("\u221A")) {
                                input.value = input.value.replace(
                                    power + "\u221A(" + number + ")",
                                    "Math.pow(" + number + ", 1/" + real + ")"
                                );
                            } /* this "if" block was written by AI to prevent errors. my replacement was non reliant
                                on the parentheses placement or root placement so before, 
                                it could find the wrong digit on accident.
                              */
                            real = "";
                            power = "";
                            number = "";
                    }
                    else if (original[i] == "+" || original[i] == "-" || original[i] == "/" || original[i] == "x") {
                        break;
                    }
                }
                number="";
                continue;   
            }
        }
        more = false;
        root = false;
        power = false;
        exponent = false;
        done = false;
        extra = false;
        input.value = eval(input.value);
        input.value = input.value.replaceAll("NaN", "Undefined");
        if (input.value != "Undefined" || input.value != "Infinity" || input.value != "NaN") {
            recent = input.value;
        }
        else {
            recent = "";
        }
        count = 0;

    }    
}


