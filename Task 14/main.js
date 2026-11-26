// Get Elements

const mobileForm = document.getElementById("mobileForm");
const nameInput = document.getElementById("nameInput");
const priceInput = document.getElementById("priceInput");
const submitBtn = document.getElementById("submitBtn");
const cancelBtn = document.getElementById("cancelBtn");
const tableBody = document.getElementById("tableBody");
const emptyMessage = document.getElementById("emptyMessage");


// Variables

let mobiles = [];
let selectedId = null;


// Get Data From Local Storage

try {

    const savedMobiles = localStorage.getItem("mobiles");

    if (savedMobiles) {

        const parsedMobiles = JSON.parse(savedMobiles);

        if (Array.isArray(parsedMobiles)) {
            mobiles = parsedMobiles;
        }

    }

} catch (error) {

    console.error("Could not load mobiles:", error);

}


// Save Data

function saveData() {

    try {

        localStorage.setItem("mobiles", JSON.stringify(mobiles));

    } catch (error) {

        alert("The browser could not save the data.");

        console.error(error);

    }

}


// Display Mobiles

function displayMobiles() {

    tableBody.innerHTML = "";

    if (mobiles.length === 0) {

        emptyMessage.hidden = false;

        return;

    }

    emptyMessage.hidden = true;

    mobiles.forEach(function(mobile, index) {

        const row = document.createElement("tr");

        const numberCell = document.createElement("td");
        const nameCell = document.createElement("td");
        const priceCell = document.createElement("td");
        const actionsCell = document.createElement("td");

        numberCell.textContent = index + 1;
        nameCell.textContent = mobile.name;
        priceCell.textContent = mobile.price;

        // Edit Button

        const editBtn = document.createElement("button");

        editBtn.textContent = "Edit";
        editBtn.className = "action-btn edit-btn";
        editBtn.dataset.id = mobile.id;

        // Delete Button

        const deleteBtn = document.createElement("button");

        deleteBtn.textContent = "Delete";
        deleteBtn.className = "action-btn delete-btn";
        deleteBtn.dataset.id = mobile.id;

        actionsCell.append(editBtn, deleteBtn);

        row.append(
            numberCell,
            nameCell,
            priceCell,
            actionsCell
        );

        tableBody.appendChild(row);

    });

}


// Reset Form

function resetForm() {

    mobileForm.reset();

    selectedId = null;

    submitBtn.textContent = "Create";

    cancelBtn.hidden = true;

}


// Add And Update Mobile

mobileForm.addEventListener("submit", function(e) {

    e.preventDefault();

    const mobileName = nameInput.value.trim();

    const mobilePrice = priceInput.value;

    if (mobileName === "" || mobilePrice === "" || Number(mobilePrice) < 0) {

        alert("Please enter valid mobile data");

        return;

    }

    const mobile = {

        id: selectedId === null ? Date.now() : selectedId,

        name: mobileName,

        price: Number(mobilePrice)

    };


    if (selectedId === null) {

        // Create

        mobiles.push(mobile);

    } else {

        // Update

        const index = mobiles.findIndex(function(item) {

            return item.id === selectedId;

        });

        if (index !== -1) {

            mobiles[index] = mobile;

        }

    }


    saveData();

    displayMobiles();

    resetForm();

});


// Edit Mobile

function editMobile(id) {

    const mobile = mobiles.find(function(item) {

        return item.id === id;

    });

    if (!mobile) return;

    nameInput.value = mobile.name;

    priceInput.value = mobile.price;

    selectedId = id;

    submitBtn.textContent = "Update";

    cancelBtn.hidden = false;

}


// Delete Mobile

function deleteMobile(id) {

    const confirmDelete = confirm("Are you sure you want to delete this mobile?");

    if (!confirmDelete) return;

    mobiles = mobiles.filter(function(item) {

        return item.id !== id;

    });

    saveData();

    displayMobiles();

    if (selectedId === id) {

        resetForm();

    }

}


// Table Events

tableBody.addEventListener("click", function(e) {

    const id = Number(e.target.dataset.id);

    if (e.target.classList.contains("edit-btn")) {

        editMobile(id);

    }

    if (e.target.classList.contains("delete-btn")) {

        deleteMobile(id);

    }

});


// Cancel Button

cancelBtn.addEventListener("click", function() {

    resetForm();

});


// Initial Display

displayMobiles();