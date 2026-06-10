let books = [];

function addBook() {

    let bookInput = document.getElementById("bookName");
    let bookName = bookInput.value;

    if(bookName === ""){
        alert("Please enter a book name");
        return;
    }

    books.push(bookName);

    displayBooks();

    bookInput.value = "";
}

function displayBooks() {

    let bookList = document.getElementById("bookList");

    bookList.innerHTML = "";

    books.forEach((book, index) => {

        let li = document.createElement("li");

        li.innerHTML = `
            ${book}
            <button onclick="deleteBook(${index})">Delete</button>
        `;

        bookList.appendChild(li);
    });
}

function deleteBook(index) {

    books.splice(index, 1);

    displayBooks();
}