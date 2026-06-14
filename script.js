const myLibrary = [];
const dialog = document.querySelector("dialog");
const showDialogButton = document.querySelector("dialog + button");
const closeDialogButton = document.querySelector("dialog button");

function Book(title, author, pages, read) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
    this.toggleReadStatus = function() {
        if (this.read) {
            this.read = false;
        } else {
            this.read = true;
        }
    };
}

function addBookToLibrary(title, author, pages, read, library) {
    const newBook = new Book(title, author, pages, read);
    newBook.id = crypto.randomUUID();
    library.push(newBook);
}

function displayBooksFromLibrary(library) {
    clearTable();

    for (const book of library) {
        const tableBody = document.querySelector("tbody");
        const tableRow = document.createElement("tr");
        tableBody.appendChild(tableRow);
        const values = [book.title, book.author, book.pages, book.read, book.id]
        

        for (let i = 0; i < values.length; i++) {
            const value = values[i];
            const tableCell = document.createElement("td");

            if (i === 3) { // the value of book.read
                // Create read status button
                const readStatusButton = document.createElement("button");

                if (book.read) {
                    readStatusButton.textContent = "Read";
                } else {
                    readStatusButton.textContent = "Not read yet";
                }

                tableCell.appendChild(readStatusButton);

                readStatusButton.addEventListener("click", e => {
                    e.preventDefault();
                    book.toggleReadStatus();
                    displayBooksFromLibrary(library);
                })
            } else {
                tableCell.textContent = `${value}`;
            }
            
            tableRow.appendChild(tableCell);
            
        }

        // Create remove button

        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove";
        removeButton.classList.add("remove");
        removeButton.setAttribute("data-id", book.id);

        removeButton.addEventListener("click", e => {
            e.preventDefault();

            const id = removeButton.dataset.id;
            const index = library.findIndex(book => book.id === id);
            library.splice(index, 1);
            displayBooksFromLibrary(library);
        });

        const tableCell = document.createElement("td");
        tableCell.appendChild(removeButton);
        tableRow.appendChild(tableCell);
    }
}

showDialogButton.addEventListener("click", e => {
    e.preventDefault();
    dialog.showModal();
});

closeDialogButton.addEventListener("click", e => {
    e.preventDefault();

    const title = document.querySelector("form input#title").value;
    const author = document.querySelector("form input#author").value;
    const pages = document.querySelector("form input#pages").value;
    const read = document.querySelector("form input#read").checked;

    addBookToLibrary(title, author, pages, read, myLibrary);
    displayBooksFromLibrary(myLibrary);
    dialog.close();
});

function clearTable() {
    const tableRows = document.querySelectorAll("tbody tr");
    tableRows.forEach(row => row.remove());
}

addBookToLibrary("Une si longue lettre", "Mariama Ba", 255, true, myLibrary);
addBookToLibrary("Deepwork", "Cal Newport", 270, false, myLibrary);
displayBooksFromLibrary(myLibrary);
