let captcha;

function generateCaptcha(){

captcha = Math.floor(1000 + Math.random() * 9000);

document.getElementById("captcha").innerText =
"Captcha: " + captcha;

}

window.onload = generateCaptcha;

function validateCaptcha(){

let userInput =
document.getElementById("captchaInput").value;

if(userInput == captcha){
alert("Login Successful");
return true;
}
else{
alert("Incorrect Captcha");
return false;
}

}