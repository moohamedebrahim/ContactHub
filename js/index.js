var closeTag = document.querySelector(".close-btn");
var darkbgsection = document.querySelector(".darkbgsection");
var buttonCancel = document.querySelector(".buttonCancel");
var AddCantactBtn = document.querySelector(".AddCantactBtn");
var buttonSubmit = document.querySelector(".buttonSubmit");
var buttonUpdate = document.querySelector(".buttonUpdate");
var AddCantactBtnM = document.querySelector(".AddCantactBtnM");
var AddToFavorite = document.querySelector(".addtofav");
var AddToEmrgancey = document.querySelector(".addtoemr");
var favimgicon = document.querySelector(".favimgicon");
var emgimgicon = document.querySelector(".emgimgicon");
var Options = document.querySelector(".options .emergancyadd");
var Noemrgancy = document.querySelector(".Noemrgancy");
var searchInput = document.querySelector("#search");
var AddText = document.querySelector(".addText");
var EditText = document.querySelector(".editText");

// inputs declaeations
var photoInput = document.querySelector("#photo");
var nameInput = document.querySelector("#name");
var phoneInput = document.querySelector("#phone");
var emailInput = document.querySelector("#email");
var addressInput = document.querySelector("#address");
var groupInput = document.querySelector("#group");
var NotesInput = document.querySelector("#Notes");
var emgcheckbox = document.querySelector("#checkbox");
var favcheckbox = document.querySelector("#favcheckbox");
var buttonSubmit = document.querySelector(".buttonSubmit");

var ContactList;
var TheIndex;
if (localStorage.getItem("contact") == null) {
  ContactList = [];
} else {
  ContactList = JSON.parse(localStorage.getItem("contact"));
}

// To Add contact
function addcontact() {
  if (nameInput.classList.contains("in-valid") || nameInput.value === "") {
    return Swal.fire({
      icon: "error",
      title: "Invalid Name",
      text: "Please enter a valid name!",
    });
  }

  if (phoneInput.classList.contains("in-valid") || phoneInput.value === "") {
    return Swal.fire({
      icon: "error",
      title: "Invalid Phone Number",
      text: "Please enter a valid phone number!",
    });
  }

  if (emailInput.classList.contains("in-valid") || emailInput.value === "") {
    return Swal.fire({
      icon: "error",
      title: "Invalid Email",
      text: "Please enter a valid email!",
    });
  }
  if (groupInput.classList.contains("in-valid") || groupInput.value === "") {
    return Swal.fire({
      icon: "error",
      title: "Invalid Group",
      text: "Choose Your Group",
    });
  }
  if (
    addressInput.classList.contains("in-valid") ||
    addressInput.value === ""
  ) {
    return Swal.fire({
      icon: "error",
      title: "Invalid Addresss",
      text: "Choose Your address",
    });
  }
  Swal.fire({
    title: "Done",
    icon: "success",
    text: "Contact successfully added.",
    draggable: true,
  });
  var contact = {
    name: nameInput.value,
    phone: phoneInput.value,
    email: emailInput.value,
    address: addressInput.value,
    group: groupInput.value,
    Notes: NotesInput.value,
    favcheckbox: favcheckbox.checked,
    emgcheckbox: emgcheckbox.checked,
    img: photoInput.files[0] ? `images/${photoInput.files[0].name}` : "",
  };

  ContactList.push(contact);
  localStorage.setItem("contact", JSON.stringify(ContactList));
  darkbgsection.classList.add("d-none");
  totalContacts();
  clear();
  displayContacts();
}
var FavList;
var EmgList;
// Display Contactes
function displayContacts() {
  var cartonaa = "";
  FavList = [];
  EmgList = [];
  for (var i = 0; i < ContactList.length; i++) {
    if (ContactList[i].favcheckbox === true) {
      FavList.push(ContactList[i]);
    }
    if (ContactList[i].emgcheckbox === true) {
      EmgList.push(ContactList[i]);
    }

    cartonaa += `<div class="col-lg-6 col-md-12 mb-3">
  <div
    class="card-contact d-flex flex-column overflow-hidden h-100 bg-white p-3 "
  >
    <!-- Contact Top -->
    <div class="contactTop">
      <div class="contact-info d-flex align-items-start gap-3">
        <!-- Image + Icons -->
        <div class="position-relative flex-shrink-0">
          <div class="UserImg fs-3">${
            ContactList[i].img &&
            ContactList[i].img !== "" &&
            ContactList[i].img !== "undefined"
              ? `<img src="${ContactList[i].img}" class="UserImg" />`
              : `<div class="UserImg fs-3">${ContactList[i].name.charAt(
                  0
                )}</div>`
          }
</div>

          <a
            title="emergency"
            class="emgimgicon ${ContactList[i].emgcheckbox ? "" : "d-none"}"
          >
            <i class="fas fa-heart-pulse"></i>
          </a>

          <a
            title="favorite"
            class="favimgicon ${ContactList[i].favcheckbox ? "" : "d-none"}"
          >
            <i class="fas fa-star"></i>
          </a>
        </div>

        <!-- Name & Phone -->
        <div class="pt-1">
          <h3 class="overflow-hidden user_name">${ContactList[i].name}</h3>
          <div class="d-flex align-items-center gap-2 mt-1">
            <div class="callIcon">
              <i class="fas fa-phone"></i>
            </div>
            <span class="UserNumber">${ContactList[i].phone}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Contact Middle -->
    <div class="ContactMiddel mb-2">
      <!-- Email -->
      <div class="d-flex align-items-center gap-3 mb-2 mt-3">
        <div
          class="emailContant d-flex justify-content-center align-items-center gap-1"
        >
          <i class="fas fa-envelope"></i>
        </div>
        <span>${ContactList[i].email}</span>
      </div>

      <!-- Address -->
      <div class="d-flex gap-2">
        <div
          class="locationContant d-flex justify-content-center align-items-center"
        >
          <i class="fas fa-location-dot"></i>
        </div>
        <span>${ContactList[i].address}</span>
      </div>
    </div>

    <!-- Emergency Badge -->
    <div class="options rounded-4 mb-2 pb-4">
      <div
        class="emergancyadd d-flex align-items-center gap-2 p-2 ${
          ContactList[i].emgcheckbox ? "" : "d-none"
        }"
      >
        <span class="rounded-5">
          <i class="fas fa-heart-pulse"></i> Emergency
        </span>
      </div>
    </div>

    <!-- Bottom Buttons -->
    <div class="bottomContact">
      <div class="d-flex align-items-center gap-2">
        <a href="tel:${ContactList[i].phone}" title="call" class="call">
          <i class="fas fa-phone"></i>
        </a>

        <a
          href="mailto:${ContactList[i].email}"
          title="email"
          class="emailcontact"
        >
          <i class="fas fa-envelope"></i>
        </a>
      </div>

      <div class="d-flex align-items-center gap-2">
        <!-- Favorite Button -->
        <button class="addtofav" onclick="addtofavicon(${i})">
          <i class="fa-regular fa-star"></i>
        </button>

        <!-- Emergency Button -->
        <button
          class="addtoemr position-relative"
          onclick="addtoemgicon(${i})"
        >
          <i class="fa-regular fa-heart heart1"></i>
          <i
            class="fas fa-heart-pulse position-absolute heart2 ${
              ContactList[i].emgcheckbox ? "" : "d-none"
            }"
          ></i>
        </button>

        <!-- Edit -->
        <button class="edit" onclick="editContacts(${i})" >
          <i class="fas fa-pen"></i>
        </button>

        <!-- Delete -->
        <button class="delet">
          <i class="fas fa-trash-can" onclick="deleteContact(${i})"></i>
        </button>
      </div>
    </div>
  </div>
</div>`;
  }
  if (cartonaa == "") {
    document.querySelector(
      ".Contantrow"
    ).innerHTML = `<div class="contact-space ">
                  <div class="row justify-content-center align-items-center">
                    <div class="add-space">
                      <div
                        class="add-icon d-flex justify-content-center align-items-center"
                      >
                        <i class="fas fa-address-book"></i>
                      </div>
                      <p class="m-0 text-center">No contacts found</p>
                    </div>
                  </div>
                </div>`;
  } else {
    document.querySelector(".Contantrow").innerHTML = cartonaa;
  }
  localStorage.setItem("favlist", JSON.stringify(FavList));
  DisplayFav();
  DisplayEmg();
}
displayContacts();

// Delete contact
function deleteContact(deleteindex) {
  Swal.fire({
    title: "Delete Contact?",
    text: `Are you sure you want to delete ${ContactList[deleteindex].name}? This action cannot be undone.`,
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!",
  }).then((result) => {
    if (result.isConfirmed) {
      ContactList.splice(deleteindex, 1);
      localStorage.setItem("contact", JSON.stringify(ContactList));
      displayContacts();
      totalContacts();
      totalFavContacts();
      totalEmgContacts();
      Swal.fire({
        title: "Deleted!",
        text: "Contact has been deleted.",
        icon: "success",
      });
    }
  });
}

//Update Contact
function editContacts(index) {
  TheIndex = index;
  nameInput.value = ContactList[index].name;
  phoneInput.value = ContactList[index].phone;
  emailInput.value = ContactList[index].email;
  addressInput.value = ContactList[index].address;
  groupInput.value = ContactList[index].group;
  NotesInput.value = ContactList[index].Notes;
  favcheckbox.checked = ContactList[index].favcheckbox;
  emgcheckbox.checked = ContactList[index].emgcheckbox;
  darkbgsection.classList.remove("d-none");
  EditText.classList.remove("d-none");
  AddText.classList.add("d-none");
  buttonSubmit.classList.add("d-none");
  buttonUpdate.classList.remove("d-none");
}
function UpdateContacts() {
  if (nameInput.classList.contains("in-valid") || nameInput.value === "") {
    return Swal.fire({
      icon: "error",
      title: "Invalid Name",
      text: "Please enter a valid name!",
    });
  }

  if (phoneInput.classList.contains("in-valid") || phoneInput.value === "") {
    return Swal.fire({
      icon: "error",
      title: "Invalid Phone Number",
      text: "Please enter a valid phone number!",
    });
  }

  if (emailInput.classList.contains("in-valid") || emailInput.value === "") {
    return Swal.fire({
      icon: "error",
      title: "Invalid Email",
      text: "Please enter a valid email!",
    });
  }
  if (groupInput.classList.contains("in-valid") || groupInput.value === "") {
    return Swal.fire({
      icon: "error",
      title: "Invalid Group",
      text: "Choose Your Group",
    });
  }
  if (
    addressInput.classList.contains("in-valid") ||
    addressInput.value === ""
  ) {
    return Swal.fire({
      icon: "error",
      title: "Invalid Addresss",
      text: "Choose Your address",
    });
  }
  ContactList[TheIndex].name = nameInput.value;
  ContactList[TheIndex].phone = phoneInput.value;
  ContactList[TheIndex].email = emailInput.value;
  ContactList[TheIndex].address = addressInput.value;
  ContactList[TheIndex].group = groupInput.value;
  ContactList[TheIndex].Notes = NotesInput.value;
  ContactList[TheIndex].favcheckbox = favcheckbox.checked;
  ContactList[TheIndex].emgcheckbox = emgcheckbox.checked;
  if (photoInput.files[0]) {
    ContactList[TheIndex].img = `images/${photoInput.files[0].name}`;
  }
  buttonSubmit.classList.remove("d-none");
  buttonUpdate.classList.add("d-none");
  darkbgsection.classList.add("d-none");
  localStorage.setItem("contact", JSON.stringify(ContactList));
  displayContacts();
  totalContacts();
  totalFavContacts();
  totalEmgContacts();
  clear();
  Swal.fire({
    title: "Updated Successfully",
    text: "Contact has been updated successfully!",
    icon: "success",
    draggable: true,
  });
}

// Search Contant
function search() {
  var value = searchInput.value;
  var cartonaa = "";
  for (var i = 0; i < ContactList.length; i++) {
    if (
      ContactList[i].name.toLowerCase().includes(value.toLowerCase()) ||
      ContactList[i].email.toLowerCase().includes(value.toLowerCase()) ||
      ContactList[i].phone.includes(value)
    ) {
      cartonaa += `<div class="col-lg-6 col-md-12 mb-3">
  <div
    class="card-contact d-flex flex-column overflow-hidden h-100 bg-white p-3 "
  >
    <!-- Contact Top -->
    <div class="contactTop">
      <div class="contact-info d-flex align-items-start gap-3">
        <!-- Image + Icons -->
        <div class="position-relative flex-shrink-0">
          <div class="UserImg fs-3">${ContactList[i].name.charAt(0)}</div>

          <a
            title="emergency"
            class="emgimgicon ${ContactList[i].emgcheckbox ? "" : "d-none"}"
          >
            <i class="fas fa-heart-pulse"></i>
          </a>

          <a
            title="favorite"
            class="favimgicon ${ContactList[i].favcheckbox ? "" : "d-none"}"
          >
            <i class="fas fa-star"></i>
          </a>
        </div>

        <!-- Name Phone -->
        <div class="pt-1">
          <h3 class="overflow-hidden user_name">${ContactList[i].name}</h3>
          <div class="d-flex align-items-center gap-2 mt-1">
            <div class="callIcon">
              <i class="fas fa-phone"></i>
            </div>
            <span class="UserNumber">${ContactList[i].phone}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Contact Middle -->
    <div class="ContactMiddel mb-2">
      <!-- Email -->
      <div class="d-flex align-items-center gap-3 mb-2 mt-3">
        <div
          class="emailContant d-flex justify-content-center align-items-center gap-1"
        >
          <i class="fas fa-envelope"></i>
        </div>
        <span>${ContactList[i].email}</span>
      </div>

      <!-- Address -->
      <div class="d-flex gap-2">
        <div
          class="locationContant d-flex justify-content-center align-items-center"
        >
          <i class="fas fa-location-dot"></i>
        </div>
        <span>${ContactList[i].address}</span>
      </div>
    </div>

    <!-- Emergency Badge -->
    <div class="options rounded-4 mb-2 pb-4">
      <div
        class="emergancyadd d-flex align-items-center gap-2 p-2 ${
          ContactList[i].emgcheckbox ? "" : "d-none"
        }"
      >
        <span class="rounded-5">
          <i class="fas fa-heart-pulse"></i> Emergency
        </span>
      </div>
    </div>

    <!-- Bottom Buttons -->
    <div class="bottomContact">
      <div class="d-flex align-items-center gap-2">
        <a href="tel:${ContactList[i].phone}" title="call" class="call">
          <i class="fas fa-phone"></i>
        </a>

        <a
          href="mailto:${ContactList[i].email}"
          title="email"
          class="emailcontact"
        >
          <i class="fas fa-envelope"></i>
        </a>
      </div>

      <div class="d-flex align-items-center gap-2">
        <!-- Favorite Button -->
        <button class="addtofav" onclick="addtofavicon(${i})">
          <i class="fa-regular fa-star"></i>
        </button>

        <!-- Emergency Button -->
        <button
          class="addtoemr position-relative"
          onclick="addtoemgicon(${i})"
        >
          <i class="fa-regular fa-heart heart1"></i>
          <i
            class="fas fa-heart-pulse position-absolute heart2 ${
              ContactList[i].emgcheckbox ? "" : "d-none"
            }"
          ></i>
        </button>

        <!-- Edit -->
        <button class="edit" onclick="editContacts(${i})">
          <i class="fas fa-pen"></i>
        </button>

        <!-- Delete -->
        <button class="delet">
          <i class="fas fa-trash-can" onclick="deleteContact(${i})"></i>
        </button>
      </div>
    </div>
  </div>
</div>`;
    }
  }

  if (cartonaa == "") {
    document.querySelector(
      ".Contantrow"
    ).innerHTML = `<div class="contact-space ">
                  <div class="row justify-content-center align-items-center">
                    <div class="add-space">
                      <div
                        class="add-icon d-flex justify-content-center align-items-center"
                      >
                        <i class="fas fa-address-book"></i>
                      </div>
                      <p class="m-0 text-center">No contacts found</p>
                    </div>
                  </div>
                </div>`;
  } else {
    document.querySelector(".Contantrow").innerHTML = cartonaa;
  }
}

// Total Contacts
function totalContacts() {
  document.querySelector(".totalNumber").innerHTML = ContactList.length;
}

// Regex
function validation(element) {
  var regex = {
    name: /^[a-z]{2,20}( [a-z]{2,20})?$/i,
    phone: /^(010|011|012|015)\d{8}$/,
    email: /^\w{6,20}@(gmail|hotmail|yahoo).com$/,
    address: /^.{3,100}$/,
    group: /^(Family|Friends|Work|School|Other)$/,
    Notes: /^.{10,200}$/,
  };
  if (regex[element.id].test(element.value) == true) {
    element.nextElementSibling.classList.add("d-none");
    element.classList.add("is-valid");
    element.classList.remove("in-valid");
  } else {
    element.nextElementSibling.classList.remove("d-none");
    element.classList.add("in-valid");
    element.classList.remove("is-valid");
  }
}

// Submit form
buttonSubmit.addEventListener("click", function (e) {
  e.preventDefault();
  addcontact();
});

// Clear Inputs
function clear() {
  nameInput.value = null;
  phoneInput.value = null;
  emailInput.value = null;
  addressInput.value = null;
  groupInput.value = null;
  NotesInput.value = null;
  favcheckbox.checked = false;
  emgcheckbox.checked = false;
  photoInput.value = null;
}

// ADD TO FAVORITE
function addtofavicon(index) {
  if (ContactList[index].favcheckbox) {
    ContactList[index].favcheckbox = false;
  } else {
    ContactList[index].favcheckbox = true;
  }
  if (ContactList[index].favcheckbox == true) {
    FavList.push(ContactList[index]);
  } else {
    for (var i = 0; i < FavList.length; i++) {
      if (FavList[i] === ContactList[index]) {
        FavList.splice(i, 1);
        break;
      }
    }
  }

  localStorage.setItem("favlist", JSON.stringify(FavList));
  localStorage.setItem("contact", JSON.stringify(ContactList));
  displayContacts();
  DisplayFav();
  totalFavContacts();
}

// Total Favourite  Contacts
function totalFavContacts() {
  document.querySelector(".totalFav").innerHTML = FavList.length;
}

// display Favourite Contacts
function DisplayFav() {
  var cartonaa = "";

  for (var i = 0; i < FavList.length; i++) {
    cartonaa += `
      <div class="row mb-2">
        <div class="col-lg-12 col-md-6">
          <a href="tel:${FavList[i].phone}"
            class="Favcard p-2 bg-white rounded-2 d-flex justify-content-between align-items-center">

            <div class="d-flex gap-2">
              <div class="favimg">${FavList[i].name.charAt(0)}</div>

              <div class="favinfo">
                <h3 class="m-0">${FavList[i].name}</h3>
                <span>${FavList[i].phone}</span>
              </div>
            </div>

            <div class="faviconinfo">
              <i class="fas fa-phone"></i>
            </div>
          </a>
        </div>
      </div>
    `;
  }

  if (FavList.length === 0) {
    document.querySelector(".favoriteContacts").innerHTML = `
      <p class="m-0 opacity-50 py-4">No contacts yet</p>`;
  } else {
    document.querySelector(".favoriteContacts").innerHTML = cartonaa;
  }
}

// To close  addContact
closeTag.addEventListener("click", function (e) {
  darkbgsection.classList.add("d-none");
  clear();
});
buttonCancel.addEventListener("click", function (e) {
  darkbgsection.classList.add("d-none");
  clear();
});
AddCantactBtn.addEventListener("click", function (e) {
  AddText.classList.remove("d-none");
  EditText.classList.add("d-none");
  buttonSubmit.classList.remove("d-none");
  buttonUpdate.classList.add("d-none");
  darkbgsection.classList.remove("d-none");
});
AddCantactBtnM.addEventListener("click", function (e) {
  AddText.classList.remove("d-none");
  EditText.classList.add("d-none");
  buttonSubmit.classList.remove("d-none");
  buttonUpdate.classList.add("d-none");
  darkbgsection.classList.remove("d-none");
});

window.addEventListener("load", function () {
  totalContacts();
  totalFavContacts();
  totalEmgContacts();
});

// ADD TO Emergancy
function addtoemgicon(index) {
  if (ContactList[index].emgcheckbox) {
    ContactList[index].emgcheckbox = false;
  } else {
    ContactList[index].emgcheckbox = true;
  }
  if (ContactList[index].emgcheckbox == true) {
    EmgList.push(ContactList[index]);
  } else {
    for (var i = 0; i < EmgList.length; i++) {
      if (EmgList[i] === ContactList[index]) {
        EmgList.splice(i, 1);
        break;
      }
    }
  }

  localStorage.setItem("EmgList", JSON.stringify(EmgList));
  localStorage.setItem("contact", JSON.stringify(ContactList));
  displayContacts();
  DisplayEmg();
  totalEmgContacts();
}

// Total Emergancy Contacts
function totalEmgContacts() {
  document.querySelector(".totalEmg").innerHTML = EmgList.length;
}

// display Emergency Contacts
function DisplayEmg() {
  var cartonaa = "";
  for (var i = 0; i < EmgList.length; i++) {
    cartonaa += `
    <div class="row">
  <div class="col-lg-12 col-md-6">
    <a
      href="tel:${EmgList[i].phone}"
      class="emgcard p-2 bg-white rounded-2 d-flex justify-content-between align-items-center"
    >
      <div class="d-flex gap-2">
        <div class="favimg">${EmgList[i].name.charAt(0)}</div>
        <div class="favinfo">
          <h3 class="m-0">${EmgList[i].name}</h3>
          <span>${EmgList[i].phone}</span>
        </div>
      </div>
      <div class="faviconinfo emgiconinfo">
        <i class="fas fa-phone"></i>
      </div>
    </a>
  </div>
</div>
 
    `;
  }

  if (EmgList.length === 0) {
    document.querySelector(".emergencyContacts").innerHTML = `
      <p class="m-0 opacity-50 py-4">No contacts yet</p>`;
  } else {
    document.querySelector(".emergencyContacts").innerHTML = cartonaa;
  }
}

// localStorage.clear()