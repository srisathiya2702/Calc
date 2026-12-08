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