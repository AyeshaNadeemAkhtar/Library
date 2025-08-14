# Library App

A simple web app for adding your books and keeping track of it's status whether you
have read the book or not.

## Explanation of script.js

```
const STORAGE_KEY = "myLibrary";

```

This is how I create a constant named **myLibrary** which i will later use to add in localStorage. **localStorage** is the browser's storage where you store some data which can remain consistent across your pages
and can be saved there even after the reloading the page.

```
 function Book(
        title,
        author,
        noOfPages,
        readOrNot,
        yearOfPublication,
        ISBN,
        coverPicture
      ) {
        this.title = title;
        this.author = author;
        this.noOfPages = noOfPages;
        this.readOrNot = readOrNot;
        this.yearOfPublication = yearOfPublication;
        this.ISBN = ISBN;
        this.coverPicture = coverPicture;
      }
```

I created a book object and set it's attributes.

```
 function addBookToLibrary(
        ...args
      ) {
        /* Make a book Object */
        const book = new Book(...args);
        book.id = self.crypto.randomUUID();
        myLibrary.push(book);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(myLibrary));

      }

```

Passing in _...args_ as all arguments in book and setItem in localStorage.
