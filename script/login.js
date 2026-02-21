document.getElementById('btnLogin').addEventListener('click',function(){
    // get the mobile number
const numberInput = document.getElementById('number');
const checkinput= numberInput.value;
    // get the pin
    const pinInput= document.getElementById('pin');
    const checkPin= pinInput.value;
    // match the pin and mobile number 
    if(checkinput=='01708406117' && checkPin =='1234'){
        alert('log-in sucsees');
        window.location.assign("/home.html");
    }else{
        alert('login unsucsess');
        return;
    }

});