function genercaptcha() {
  let captcha = "";
  let k = "";
  for (let i = 0; i < 10; i++) {
    k = 1 + Math.trunc(26 * Math.random());
    if (k % 2 == 0) {
      captcha = captcha + String.fromCharCode(64 + k);
    } else {
      captcha = captcha + String.fromCharCode(97 + k);
    }
    document.getElementById("captcha").value = captcha;
  }
}
function verif() {
  let rep = document.getElementById("rep").value;
  let Maj = 0;
  let captcha = document.getElementById("captcha").value;
  for (let i = 0; i < captcha.length; i++) {
    if (captcha[i] >= "A" && captcha[i] <= "Z") {
      Maj++;
    }
  }
  let err = document.getElementById("ang");
  if (Number(rep) != Maj || rep.length == 0) {
    alert("wngolo tchakap ki blaset kapcha");
    err.innerHTML = "merci de verifier votre captcha";
    err.style.color = "red";
    captcha.style.borderolor = "red";
    return false;
  } else {
    err.innerHTML = "mala kalbenn bar w niveau";
    err.style.color = "green";
  }
}
