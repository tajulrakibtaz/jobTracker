// machine id --> input value
function getValueFromId(id){
const input = document.getElementById(id);
const value = id.value;
return value;
}
// balance element 
function getBalence(){
    const balanceElement=document.getElementById('currentB');
    const valueBalence=balanceElement.innerText;
    return Number(valueBalence);
}
