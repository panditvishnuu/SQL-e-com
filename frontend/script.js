document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("crudForm");
    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const roleInput = document.getElementById("role");
    const saveBtn = document.getElementById("saveBtn");
    const searchInput = document.getElementById("searchInput");
    const tableBody = document.querySelector("#dataTable tbody");

    let records = JSON.parse(localStorage.getItem("records")) || [];
    let editIndex = null;

    // Render table
    function renderTable(data = records) {
        tableBody.innerHTML = "";
        data.forEach((record, index) => {
            const row = document.createElement("tr");
            row.innerHTML = `
                <td>${index + 1}</td>
                <td>${record.name}</td>
                <td>${record.email}</td>
                <td>${record.role}</td>
                <td>
                    <button class="editBtn">Edit</button>
                    <button class="deleteBtn">Delete</button>
                </td>
            `;
            tableBody.appendChild(row);
        });
        localStorage.setItem("records", JSON.stringify(records));
    }

    // Add or Update Record
    form.addEventListener("submit", (e) => {
        e.preventDefault();

        // Validation
        if (!nameInput.value.trim() || !emailInput.value.trim() || !roleInput.value.trim()) {
            alert("All fields are required!");
            return;
        }

        if (!/\S+@\S+\.\S+/.test(emailInput.value)) {
            alert("Enter a valid email!");
            return;
        }

        if (editIndex === null) {
            // Add
            records.push({ name: nameInput.value, email: emailInput.value, role: roleInput.value });
            highlightLastRow();
        } else {
            // Update
            if (confirm("Are you sure you want to update this record?")) {
                records[editIndex] = { name: nameInput.value, email: emailInput.value, role: roleInput.value };
                highlightRow(editIndex);
                editIndex = null;
                saveBtn.textContent = "Add Record";
            }
        }

        nameInput.value = "";
        emailInput.value = "";
        roleInput.value = "";

        renderTable();
    });

    // Row Highlight Animation
    function highlightLastRow() {
        renderTable();
        let lastRow = tableBody.lastElementChild;
        if (lastRow) {
            lastRow.style.backgroundColor = "#d4edda";
            setTimeout(() => lastRow.style.backgroundColor = "", 1000);
        }
    }

    function highlightRow(index) {
        renderTable();
        let row = tableBody.children[index];
        if (row) {
            row.style.backgroundColor = "#fff3cd";
            setTimeout(() => row.style.backgroundColor = "", 1000);
        }
    }

    // Edit & Delete actions
    tableBody.addEventListener("click", (e) => {
        if (e.target.classList.contains("editBtn")) {
            editIndex = [...tableBody.children].indexOf(e.target.closest("tr"));
            const record = records[editIndex];
            nameInput.value = record.name;
            emailInput.value = record.email;
            roleInput.value = record.role;
            saveBtn.textContent = "Update Record";
        }

        if (e.target.classList.contains("deleteBtn")) {
            const rowIndex = [...tableBody.children].indexOf(e.target.closest("tr"));
            if (confirm("Are you sure you want to delete this record?")) {
                records.splice(rowIndex, 1);
                renderTable();
            }
        }
    });

    // Search Functionality
    searchInput.addEventListener("input", () => {
        const term = searchInput.value.toLowerCase();
        const filtered = records.filter(record =>
            record.name.toLowerCase().includes(term) ||
            record.role.toLowerCase().includes(term)
        );
        renderTable(filtered);
    });

    // Initial Render
    renderTable();
});
