const buttonE1=document.querySelectorAll("button");
const inputFieldE1=document.querySelector("#result");
// for(let i=0;i<buttonE1.length;i++)
// {
//     buttonE1[i].addEventListener("click",()=>{
//         const buttonValue=buttonE1[i].textContent;
//         if( buttonValue==='C'){
//             clearResult();
//         }
//         else if(buttonValue==='DEL'){
//             deleteLastChar();
//         }
//         else if(buttonValue==="="){
//             calculateResult()

//         }
//         else{
//             appendValue(buttonValue);
//         }
//     });
// }
function clearResult()
{
     inputFieldE1.value="";
}
function calculateResult()
{
    inputFieldE1.value=eval(inputFieldE1.value);
}
function deleteLastChar() {
    inputFieldE1.value = inputFieldE1.value.slice(0, -1);
}
function appendValue(buttonValue){
    inputFieldE1.value+=buttonValue;
}

document.addEventListener("keydown", (event) => {
    console.log(event);
    const key = event.key;
    if ((key >= '0' && key <= '9') || key === '+' || key === '-' || key === '*' || key === '/' || key === '.') {
        appendValue(key);
    } else if (key === 'Enter' || key === '=') {
        calculateResult();
    } else if (key === 'Escape' || key === 'c' || key === 'C') {
        clearResult();
    } else if (key === 'Backspace') {
        deleteLastChar();
    }
});