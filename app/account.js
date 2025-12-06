let key = ["Company_Name", "Address", "Website", "Company_Contact"];
function homeScreen() {
  document.getElementById("home_screen").style.display = "block";
  document.getElementById("account_report").style.display = "none";
  document.getElementById("contact_creation").style.display = "none";
  document.getElementById("contact_report").style.display = "none";
  document.getElementById("account_creation").style.display = "none";
  clearAccount();
}

function openAccountCreation() {
  document.getElementById("home_screen").style.display = "none";
  document.getElementById("account_report").style.display = "none";
  document.getElementById("contact_creation").style.display = "none";
  document.getElementById("contact_report").style.display = "none";
  document.getElementById("account_creation").style.display = "block";
}

function showAccountReport() {
  document.getElementById("loaderOverlay").style.display = "flex";
  getAcc();
  document.getElementById("home_screen").style.display = "none";
  document.getElementById("account_report").style.display = "block";
  document.getElementById("contact_creation").style.display = "none";
  document.getElementById("contact_report").style.display = "none";
  document.getElementById("account_creation").style.display = "none";
  clearAccount();
}

function getAcc() {
  var config = {
    app_name: "siva-first-app",
    report_name: "All_Account_Creations",
  };
  ZOHO.CREATOR.DATA.getRecords(config).then((response) => {
    console.log("response", response);

    let table = document.getElementById("myTable2");

    let header = "<tr>";
    key.forEach((k) => {
      header += `<th>${k}</th>`;
    });
    header += "</tr>";
    table.innerHTML = header;

    response.data.forEach((response) => {
      let row = "<tr>";
      key.forEach((k) => {
        row += `<td>${response[k]}</td>`;
      });
      row += "</tr>";
      table.innerHTML += row;
    });
  });
  document.getElementById("loaderOverlay").style.display = "none";
}

function accountCreation() {
  var config = {
    app_name: "siva-first-app",
    form_name: "Account_Creation",
    payload: {
      data: {
        Company_Name: document.getElementById("companyname").value,
        Address: document.getElementById("companyaddress").value,

        Website: document.getElementById("website").value,
        Company_Contact: document.getElementById("companycontact").value,
      },
    },
  };
  console.log(config);
  ZOHO.CREATOR.DATA.addRecords(config).then(function (response) {
    if (response.code == 3000) {
      clearAccount();
      showSuccess();
    }
  });
}

function showSuccess() {
  let box = document.getElementById("successMessage");
  box.style.display = "block";

  setTimeout(() => {
    box.style.display = "none";
  }, 3000);
}
function clearAccount() {
  document.getElementById("companyname").value = "";
  document.getElementById("companyaddress").value = "";
  document.getElementById("website").value = "";
  document.getElementById("companycontact").value = "";
}
