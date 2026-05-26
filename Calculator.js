function clearscreen() {
    document.getElementById("screen").value = " ";
    document.getElementById("screen2").value = " ";
}

function addnumber(num) {
    const add = document.getElementById("screen");
    add.value += num;
    add.scrollLeft = add.scrollWidth;
}

function action() {
    const answer = eval(document.getElementById("screen").value);
    document.getElementById("screen2").value = answer;

}

function squre() {
    const squre = document.getElementById("screen").value;
    const sqvalue = root * root;
    document.getElementById("screen2").value = sqvalue;
}

function root() {
    const root = document.getElementById("screen").value;
    const rvalue = Math.sqrt(root);
    document.getElementById("screen2").value = rvalue;
}

function backspace() {
    const text = document.getElementById("screen").value;
    document.getElementById("screen").value = text.slice(0, -1);
}

document.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        action();
    }
});

document.addEventListener("keydown", function (event) {
    if (event.key === "Backspace") {
        event.preventDefault();
        backspace();
    }
})

document.addEventListener("keydown", function (event) {
    if (event.key === "1") {

        addnumber(1);
    }
    else if (event.key === "2") {
        addnumber(2);
    }
    else if (event.key === "3") {
        addnumber(3);
    }
    else if (event.key === "4") {
        addnumber(4);
    }
    else if (event.key === "5") {
        addnumber(5);
    }
    else if (event.key === "6") {
        addnumber(6);
    }
    else if (event.key === "7") {
        addnumber(7);
    }
    else if (event.key === "8") {
        addnumber(8);
    }
    else if (event.key === "9") {
        addnumber(9);
    }
    else if (event.key === "0") {
        addnumber(0);
    }
    else if (event.key === "+") {
        addnumber('+');
    }
    else if (event.key === "-") {
        addnumber('-');
    }
    else if (event.key === "*") {
        addnumber('*');
    }
    else if (event.key === "/") {
        addnumber('/');
    }
    else if (event.key === "%") {
        addnumber('%');
    }
    else if (event.key === ".") {
        addnumber('.');
    }
});

document.addEventListener("keydown", function (event) {
    if (event.key === "Delete") {
        clearscreen();
    }
});