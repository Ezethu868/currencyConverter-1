//function to convert USd to ZAR
function currencyConverter() {
    let choice=prompt("choose conversion:\n1  = Dollars to Rands\n2 = rands to dollars");
    let amount=prompt("Enter the amount:");
    let result;
    if(choice==1) {
        result = amount * 18.50;
        document.getElementById("result").innerHTML="$" + result.toFixed(2);
    } else if(choice==2) {
        result = amount / 18.50;
        document.getElementById("result").innerHTML="R " + amount + " = $" + result.toFixed(2);
    }
    else{
        document.getElementById("result").innerHTML="Invalid choice.please select 1 or 2.";
    }

}