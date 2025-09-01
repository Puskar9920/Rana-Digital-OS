const users = [
    { username: "admin", password: "1234", role: "admin" },
    { username: "user", password: "1234", role: "user" }
];
let currentRole = null;

document.getElementById("login-form").onsubmit = function(e) {
    e.preventDefault();
    const uname = document.getElementById("username").value;
    const pass = document.getElementById("password").value;
    const user = users.find(u => u.username === uname && u.password === pass);
    if (user) {
        document.getElementById("login-container").style.display = "none";
        document.getElementById("dashboard").style.display = "block";
        document.getElementById("login-error").textContent = "";
        currentRole = user.role;
        setupDashboardForRole(user.role);
    } else {
        document.getElementById("login-error").textContent = "Invalid credentials!";
    }
};

function setupDashboardForRole(role) {
    const showDataBtn = document.getElementById("show-data-btn");
    const tableWrapper = document.getElementById("table-wrapper");
    if (role === "admin") {
        showDataBtn.style.display = "block";
        tableWrapper.style.display = "none";
        showDataBtn.textContent = "Show Saved Data";
    } else {
        showDataBtn.style.display = "none";
        tableWrapper.style.display = "none";
    }
}

let dataList = [];
let editIndex = null;

function renderTable() {
    const tbody = document.querySelector("#data-table tbody");
    tbody.innerHTML = "";
    dataList.forEach((data, idx) => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${data.fullName}</td>
            <td>${data.amount}</td>
            <td>${data.message}</td>
            <td>
                <button class="action-btn edit-btn" onclick="editRow(${idx})">Edit</button>
                <button class="action-btn delete-btn" onclick="deleteRow(${idx})">Delete</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

document.getElementById("data-form").onsubmit = function(e) {
    e.preventDefault();
    const fullName = document.getElementById("fullName").value;
    const amount = document.getElementById("amount").value;
    const message = document.getElementById("message").value;
    if (editIndex !== null) {
        dataList[editIndex] = { fullName, amount, message };
        editIndex = null;
    } else {
        dataList.push({ fullName, amount, message });
    }
    renderTable();
    document.getElementById("fullName").value = "";
    document.getElementById("amount").value = "";
    document.getElementById("message").value = "";
    alert("Data saved successfully!");
};

window.editRow = function(idx) {
    const data = dataList[idx];
    document.getElementById("fullName").value = data.fullName;
    document.getElementById("amount").value = data.amount;
    document.getElementById("message").value = data.message;
    editIndex = idx;
};

window.deleteRow = function(idx) {
    if (confirm("Are you sure to delete?")) {
        dataList.splice(idx, 1);
        renderTable();
    }
};

// Only admin sees saved data table
document.getElementById("show-data-btn").onclick = function() {
    if (currentRole === "admin") {
        const tableWrapper = document.getElementById("table-wrapper");
        if (tableWrapper.style.display === "none") {
            tableWrapper.style.display = "block";
            renderTable();
            document.getElementById("show-data-btn").textContent = "Hide Saved Data";
        } else {
            tableWrapper.style.display = "none";
            document.getElementById("show-data-btn").textContent = "Show Saved Data";
        }
    }
};

// Hide everything by default for both admin/user
document.getElementById("table-wrapper").style.display = "none";
document.getElementById("show-data-btn").style.display = "none";
renderTable();
