const loginButton = document.getElementById("login-button");

loginButton.addEventListener("click", function (e) {
  e.preventDefault();
  const mobileNumber = 1786397788;
  const Pin = 7788;

  let MobileNumberValue = document.getElementById("Mobile-Number").value;
  MobileNumberValue = parseInt(MobileNumberValue);

  let PinNumberValue = document.getElementById("pin-number").value;
  PinNumberValue = parseInt(PinNumberValue);
  let warn = document.getElementById("warn");

  if (mobileNumber === MobileNumberValue && Pin === PinNumberValue) {
    warn.innerText = "";

    window.location.href = "./main.html"
  } else {
    warn.innerText = "Invalid Candidates";
    document.getElementById("Mobile-Number").value = "";
    document.getElementById("pin-number").value = "";
  }
});
