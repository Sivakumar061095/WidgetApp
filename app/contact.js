let keys = ["first_name", "last_name", "Email", "DOB", "Phone", "Company_Name"];
function openContactCreation() {
  document.getElementById("loaderOverlay").style.display = "flex";
  getAccounts();
  document.getElementById("home_screen").style.display = "none";
  document.getElementById("account_report").style.display = "none";
  document.getElementById("contact_creation").style.display = "block";
  document.getElementById("contact_report").style.display = "none";
  document.getElementById("account_creation").style.display = "none";
}

function showContactReport() {
  document.getElementById("loaderOverlay").style.display = "flex";
  getContacts();
  document.getElementById("home_screen").style.display = "none";
  document.getElementById("account_report").style.display = "none";
  document.getElementById("contact_creation").style.display = "none";
  document.getElementById("contact_report").style.display = "block";
  document.getElementById("account_creation").style.display = "none";
  clearContact();
}

function getContacts() {
  var config = {
    app_name: "siva-first-app",
    report_name: "All_Contacts",
  };
  ZOHO.CREATOR.DATA.getRecords(config).then((response) => {
    console.log("response", response);

    let table = document.getElementById("myTable");

    let header = "<tr>";
    keys.forEach((k) => {
      header += `<th>${k}</th>`;
    });
    header += "</tr>";
    table.innerHTML = header;

    response.data.forEach((response) => {
      let row = "<tr>";
      keys.forEach((k) => {
        if (k === "Company_Name") {
          row += `<td>${response.Company_Name?.zc_display_value || ""}</td>`;
        } else {
          row += `<td>${response[k]}</td>`;
        }
      });
      row += "</tr>";
      table.innerHTML += row;
    });
    document.getElementById("loaderOverlay").style.display = "none";
  });
}

function getAccounts() {
  var config = {
    app_name: "siva-first-app",
    report_name: "All_Account_Creations",
  };
  ZOHO.CREATOR.DATA.getRecords(config).then((response) => {
    let dropdown = document.getElementById("companynamelist");

    console.log(response);
    response.data.forEach((rec) => {
      console.log(rec);
      let option = document.createElement("option");
      option.value = rec.ID;
      option.textContent = rec.Company_Name;
      dropdown.appendChild(option);
    });
  });
  document.getElementById("loaderOverlay").style.display = "none";
}

function contactCreation() {
  var config = {
    app_name: "siva-first-app",
    form_name: "Contact_Creation",
    payload: {
      data: {
        first_name: document.getElementById("firstname").value,
        last_name: document.getElementById("lastname").value,

        DOB: document.getElementById("dob").value,
        Email: document.getElementById("email").value,
        Phone: document.getElementById("phone").value,
        Company_Name: document.getElementById("companynamelist").value,
      },
    },
  };
  console.log(config);
  ZOHO.CREATOR.DATA.addRecords(config).then(function (response) {
    if (response.code == 3000) {
      console.log(response);
      document.getElementById("loaderOverlay").style.display = "none";
      clearContact();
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

function clearContact() {
  document.getElementById("firstname").value = "";
  document.getElementById("lastname").value = "";
  document.getElementById("dob").value = "";
  document.getElementById("phone").value = "";
  document.getElementById("email").value = "";
  document.getElementById("companynamelist").value = "";
}
