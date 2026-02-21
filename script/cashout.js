document.getElementById('getMoney').addEventListener('click', function(){
    // 1 :get angent number and validate
    const gotAgentNum = document.getElementById('numberAgent');
    const valueChashNum = gotAgentNum.value;
    console.log(valueChashNum);
    if(gotAgentNum.length != 11){
        alert('Invalid Agent Number');
        return;
    }
  
    // 2: get amount , validate ,and converte to number 
     const gotChashOutNum = document.getElementById('chashOutNumber');
    const valueChashOutNum = gotChashOutNum.value;
    
    console.log(valueChashOutNum);
    // 3: get current balence , validate , and converte to number 
    const getcurrentB=document.getElementById('currentB');
    const valuegetcurrentB=getcurrentB.innerText;
    console.log(valuegetcurrentB);
    // 4: calculate new balence  
    const newBalence = Number(valuegetcurrentB) - Number(valueChashOutNum);
    
    if(newBalence<0){
        alert('Invalid Amount');
        return;
    }
    console.log('new balence',newBalence);
    // 5: get the pin 
    const getPin = document.getElementById('pin');
    const valueGetPin =getPin.value;

    console.log(valueGetPin);
    // 5.1 : frue ? give an alert and  set the new balence
    if(valueGetPin==1234){
        alert('Cach Out');
        getcurrentB.innerText =   newBalence;

    }else{
                alert('Wrong Pin');
 return;
    }
    // 5.2 : false? give an alert anad return
})