//Sicherheitscode gegen Code-Injection
function sanitizeInput(input) {
    return input.replace(/[^a-zA-Z0-9äöüAÖÜß ]/g,"");
}

//Suchfeld auswählen
const searchInput = document.getElementById("searchInput");

//Tabellenzeilen auswählen
const tableRows = document.querySelectorAll("#tableBody tr");

//Event Listener für Eingaben
searchInput.addEventListener("keyup", function () {

    //Eingabetext klein schreiben + sanitize
    const searchValue = sanitizeInput (
    searchInput.value.toLowerCase()
    );
    //Alle Tabellenzeilen durchgehen
    tableRows.forEach(function (row) {

        //Gesamten Text der Zeile holen
        const rowText = row.textContent.toLowerCase();

        //Prüfen, ob Suchtext enthalten ist
        if (rowText.includes(searchValue)) {
            row.style.display ="";
        } else {
            row.style.display ="none";
        }
    });
});

function sortTable(columnIndex) {
    const tableBody = document.getElementById("tableBody");
    const rows = Array.from(tableBody.querySelectorAll("tr"));

    rows.sort(function (a, b) {
        let cellA = a.children[columnIndex].textContent.toLowerCase();
        let cellB = b.children[columnIndex].textContent.toLowerCase();

        // Wenn CO2-Spalte sortiert wird
        if (columnIndex === 2) {

            cellA = parseFloat(cellA);
            cellB = parseFloat(cellB);

            return cellA - cellB;
        }

        // Textsortierung 
        return cellA.localeCompare(cellB, "de");

    });

    // Neue Reihenfolge anzeigen
    rows.forEach(function (row) {
        tableBody.appendChild(row);
    });
}

function toggleDirection() {
    const layoutRow = document.getElementById("layoutRow");
    const sidebar = document.querySelector(".sidebar");
    const mainContent = document.querySelector("main");

    layoutRow.classList.toggle("flex-row-reverse");

    if (layoutRow,classList.contains("flex-row-reverse")) {
        sidebar.style.borderRight = "none";
        sidebar.style.borderLeft = "1px solid #ccc";
        mainContent.setAttribute("dir", "rtl");
    } else {
        sidebar.style.borderLeft = "none";
        sidebar.style.borderLeft = "1px solid #ccc";
        mainContent.setAttribute("dir", "ltr");
    }
    
}



