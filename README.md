# Ex.06 Design of a Standard Calculator
## Date:08.12.2026

## AIM:
To design a web application for a standard calculator with minimum five operations using JavaScript.

## DESIGN STEPS:

### Step 1:
Clone the github repository and create Django admin interface.

### Step 2:
Change settings.py file to allow request from all hosts.

### Step 3:
Use CSS for creating attractive colors.

### Step 4:
Write JavaScript program for implementing five different operations.

### Step 5:
Validate the HTML and CSS code.

### Step 6:
Publish the website in Localhost.

## PROGRAM :
```
calc.html
<html>
<head>
    <title>JAVASCRIPT CALCULATOR</title>
    <link rel="stylesheet" href="style.css">
    <script src="calc.js" ></script>
</head>
<body>
    <h1>M SRI SATHIYA-26018933</h1>
    <div class="calculator">
        <h2>CALCULATOR</h2>
        <input type="text" id="display" placeholder="0" disabled>
        <div class="buttons">
            <button onclick="clearDisplay()" class="clear">AC</button>
            <button onclick="deleteNumber()" class="delete">DEL</button>
            <button onclick="appendValue('/')">÷</button>
            <button onclick="appendValue('*')">X</button>

            <button onclick="appendValue('7')">7</button>
            <button onclick="appendValue('8')">8</button>
            <button onclick="appendValue('9')">9</button>
            <button onclick="appendValue('-')">-</button>

            <button onclick="appendValue('4')">4</button>
            <button onclick="appendValue('5')">5</button>
            <button onclick="appendValue('6')">6</button>
            <button onclick="appendValue('+')">+</button>

            <button onclick="appendValue('1')">1</button>
            <button onclick="appendValue('2')">2</button>
            <button onclick="appendValue('3')">3</button>
            <button onclick="calculateResult()" class="equal">=</button>

            <button onclick="appendValue('0')">0</button>
            <button onclick="appendValue('.')">.</button>
        </div>
    </div>
</body>
</html>

style.css
body
{
    margin: 0;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    background-color: rgb(0, 255, 255);
    padding: 20px;
}
h1
{
    text-align: center;
}
.calculator
{
    border: solid rgb(34, 29, 198);
    border-radius: 20px;
    padding: 35px;
    width: 250px;
    text-align: center;
    background-color: rgb(14, 169, 212);
}
h2
{
    color: white;
}
button
{
    width: 50px;
    height: 40px;
    border-radius: 10px;
    background-color: rgb(219, 205, 19);
    color: white;
    font-size: 16px;
}
input
{
    width: 220px;
    height: 40px;
    font-size: 22px;
    text-align: right;
    border-radius: 8px;
    background-color: white;
}
.buttons
{
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 10px;
}
button:hover
{
    background-color: rgb(238, 15, 141);
}
.equal
{
    background-color: rgb(238, 15, 141);
}

calc.js
function appendValue(x)
{
    document.getElementById('display').value += x;
}
function clearDisplay()
{
    document.getElementById('display').value = "";
}
function operator(op)
{
    document.getElementById('display').value += op;
}
function calculateResult()
{
    var exp = document.getElementById('display').value;
    document.getElementById('display').value = eval(exp);
}
```
## OUTPUT:

<img width="1912" height="1078" alt="Screenshot 2026-12-08 154750" src="https://github.com/user-attachments/assets/0d12a483-eb18-4198-bb5a-26b6dd32e4e1" />


## RESULT:
The program for designing a standard calculator using HTML, CSS and JavaScript is executed successfully.
