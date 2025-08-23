// ---------------------------
// INDEX PAGE (Login)
// ---------------------------
const loginButton = document.getElementById("login-button");
const mobileNumber = 1786397788;
const Pin = 7788;
if (loginButton) {
  loginButton.addEventListener("click", function (e) {
    e.preventDefault();
    let MobileNumberValue = parseInt(
      document.getElementById("Mobile-Number").value
    );
    let PinNumberValue = parseInt(document.getElementById("pin-number").value);
    let warn = document.getElementById("warn");

    if (mobileNumber === MobileNumberValue && Pin === PinNumberValue) {
      warn.innerText = "";

      // ✅ Save login state
      localStorage.setItem("loggedIn", "true");

      // Redirect to main page
      window.location.href = "./main.html";
    } else {
      warn.innerText = "Invalid Candidates";
      document.getElementById("Mobile-Number").value = "";
      document.getElementById("pin-number").value = "";
      localStorage.setItem("loggedIn", "false");
    }
  });
}

// ---------------------------
// MAIN PAGE (Protection + Logout + Balance)
// ---------------------------

// ✅ Protect page from direct access
if (window.location.pathname.includes("main.html")) {
  if (!localStorage.getItem("loggedIn")) {
    window.location.href = "../index.html";
  }

  // ✅ Logout functionality
  const logoutBtn = document.getElementById("Logout-button");

  logoutBtn.addEventListener("click", () => {
    window.location.href = "../index.html";
  });
}

let Balance = 0;


let addMoneyButton = document.getElementById("add-money");

if(addMoneyButton)
{
  addMoneyButton.addEventListener("click", (e) => {
    e.preventDefault();

    const addmoney = parseInt(document.getElementById("Amount-add").value);

    if(addmoney < 0)
    {
      document.getElementById("warn").innerText = "Wrong amount";
      document.getElementById("Amount-add").value = "";
    }
else
{
    Balance = Balance + addmoney;
    let Money = document.getElementById("Money");
    Money.innerText = Balance;
    document.getElementById("Amount-add").value = "";
    document.getElementById("warn").innerText = "";
}
  });
}


