function appendValue(x)
{
    document.getElementById('display').value += x;
}
function clearDisplay()
{
    document.getElementById('display').value = "";
}
function deleteNumber()
{
    var ans = document.getElementById('display').value;
    document.getElementById('display').value = ans.substring(0, ans.length - 1);
}
function calculateResult()
{
    var exp = document.getElementById('display').value;
    var ans = eval(exp);
    document.getElementById('display').value = ans;
}