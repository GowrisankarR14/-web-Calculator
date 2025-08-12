let firstNumber="";
let secondNumber="";
let operator="";
function symbolSound() {
    const sound = document.getElementById("numSound");
    sound.currentTime = 0; 
    sound.play();
}
function append(number){
    symbolSound();
    if(operator===""){
        firstNumber+=number;
        document.getElementById('res').value=firstNumber;
    }
    else{
        secondNumber+=number;
        document.getElementById('res').value=firstNumber+operator+secondNumber;

    }

}
function operate(op){
    symbolSound();

    operator=op;
    document.getElementById('res').value=firstNumber+operator;
}



function calculate(){
    symbolSound();

    let result;
    switch(operator){
    case '+':
result=parseInt(firstNumber)+parseInt(secondNumber);
break;
case '-':
result=parseInt(firstNumber)-parseInt(secondNumber);
break;
case '*':
result=parseInt(firstNumber)*parseInt(secondNumber);
break;
case '/':
result=parseInt(firstNumber)/parseInt(secondNumber);
break;
}
document.getElementById('res').value=result;
}


function clearresult(){
    symbolSound();

    firstNumber="";
    secondNumber="";
    operator="";
    document.getElementById('res').value="";
}
