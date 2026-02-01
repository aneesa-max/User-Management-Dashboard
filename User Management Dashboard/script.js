var users = [];

function toggleSidebar() {
    var sidebar = document.getElementById("sidebar");
    if (sidebar.style.display === "none") {
        sidebar.style.display = "block";
    } else {
        sidebar.style.display = "none";
    }
}

function addUser() {
    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var role = document.getElementById("role").value;
    var errorMsg = document.getElementById("errorMsg");

    if (name === "" || email === "" || role === "") {
        errorMsg.innerText = "All fields are required!";
        return;
    }

    var user = {
        name: name,
        email: email,
        role: role
    };

    users.push(user);
    displayUsers();

    document.getElementById("userForm").reset();
    errorMsg.innerText = "";

    var modal = bootstrap.Modal.getInstance(document.getElementById("addUserModal"));
    modal.hide();
}

function displayUsers() {
    var tableBody = document.getElementById("userTableBody");
    tableBody.innerHTML = "";

    for (var i = 0; i < users.length; i++) {
        tableBody.innerHTML +=
            "<tr>" +
            "<td>" + (i + 1) + "</td>" +
            "<td>" + users[i].name + "</td>" +
            "<td>" + users[i].email + "</td>" +
            "<td>" + users[i].role + "</td>" +
            "<td><button class='btn btn-danger btn-sm' onclick='deleteUser(" + i + ")'>Delete</button></td>" +
            "</tr>";
    }
}

function deleteUser(index) {
    users.splice(index, 1);
    displayUsers();
}
