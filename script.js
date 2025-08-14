const STORAGE_KEY = "myLibrary";



let myLibrary = [];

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

      function addBookToLibrary(
        ...args
      ) {
        /* Make a book Object */
        const book = new Book(...args);
        book.id = self.crypto.randomUUID();
        myLibrary.push(book);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(myLibrary));

      }


      function loadLibrary() {
        const storedLibrary = localStorage.getItem(STORAGE_KEY);
        if (storedLibrary)
        {
          myLibrary.length = 0;
          const parsed = (JSON.parse(storedLibrary));
          parsed.forEach(obj => {
            const book = new Book(
              obj.title,
              obj.author,
              obj.noOfPages,
              obj.readOrNot,
              obj.yearOfPublication,
              obj.ISBN,
              obj.coverPicture
            );

            book.id = obj.id;
            myLibrary.push(book);
          });
        }
        else
        {
                addBookToLibrary(
        "Revival of Religious Sciences",
        "Al-Ghazzali",
        178,
        "Yes",
        1993,
        "1111122222",
        "Images/revival.png"
      );
      addBookToLibrary(
        "My Life with Taliban",
        "Abdul-Salam-Zaeef",
        189,
        "Yes",
        2007,
        "8888877777",
        "Images/taliban.png"
      );
      addBookToLibrary(
        "Perilous Intimacies",
        "Sher Ali Tareen",
        190,
        "No",
        2022,
        "5555577777",
        "Images/perilous.png"
      );
      addBookToLibrary(
        "Islam and Secular Mind",
        "Tariq Jan",
        247,
        "Currently Reading",
        1999,
        "4444455555",
        "Images/secular.png"
      );

      addBookToLibrary(
        "Creative Act",
        "Rick Rubin",
        200,
        "Yes",
        2021,
        "6666677777",
        "Images/creative.png"
      );
      addBookToLibrary(
        "Surrounded by Idiots",
        "Thomas Erikson",
        210,
        "Yes",
        2022,
        "8888899999",
        "Images/surrounded.png"
      );

       
        }
      }
    

    
      function displayBook() {
          const cards = document.querySelector(".cards");

        if (!cards)  return;
        cards.innerHTML = ""; // DOUBT

        myLibrary.forEach(book => {
          const card = document.createElement("div");

          card.setAttribute("class", "card");
          card.setAttribute("data-id", book.id);
          card.setAttribute("read-status", book.readOrNot);
          

          card.innerHTML = `
        <div class="cover-picture">
        <img src="${book.coverPicture}" alt="${book.title} Cover" />
        </div>

        <div>
        <button class="read">Mark as Read</button>
        <button class="remove">Remove</button>
        </div>
        `;
          cards.append(card);
        });
      }
      

      function workWithSubmitButton()
      {
        const submitButton = document.querySelector(".submit-button");

        if (submitButton) {
        submitButton.addEventListener("click", (e) => {
            e.preventDefault();
            
            let title = document.querySelector(".title").value;
            let author = document.querySelector(".author").value;
            let noOfPages = document.querySelector(".noOfPages").value;
            let yearOfPublication = document.querySelector(".year").value;
            let ISBN = document.querySelector(".isbn").value;
            let coverPictureFileInput = document.querySelector(".cover-picture-input");
            let readOrNot = document.querySelector('input[name="readOrNot"]:checked')?.value;


            const file = coverPictureFileInput.files[0];

            if (file) {
              const reader = new FileReader();

              reader.onload = function(event) {
                const base64Image = event.target.result;

                loadLibrary();

                addBookToLibrary(title, author, noOfPages, readOrNot, yearOfPublication, ISBN, base64Image);

                window.location.href = "index.html";

              };
              reader.readAsDataURL(file);
            }
         else
         {
          alert("Please select a cover picture");
         }
            
            
             
            
        });

      }
      

    }

let path = window.location.pathname;
let filename = path.substring(path.lastIndexOf('/') + 1);
if (!filename) filename = "index.html";


if (filename === "index.html")
{
  loadLibrary();
  displayBook();
} else if (filename === "form.html")
{
  workWithSubmitButton();
}


/* Understand Every THing of Code
Work on Read status and REmove */

const removeButton = document.querySelectorAll(".remove").forEach(button => {
  button.addEventListener("click", function(event)  {
  const removableCard = event.target.closest("[data-id]");
  const id = removableCard.dataset.id;

  myLibrary = myLibrary.filter(book => book.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(myLibrary));


  if (removableCard)
  {
  removableCard.remove();
  }
});
});


/* RUn removalbe function through and also make sure that localStorage
and myLibrary is updated correctly 
implement read-status */



Book.prototype.toggleReadStatus = function(button)
{

  if (this.readOrNot === "✓ Read Already")
  {
    this.readOrNot = "× Haven't Read";
  }
  else if (this.readOrNot === "× Haven't Read")
  {
    this.readOrNot = "⊙ Currently Reading";
  }
  else
  {
    this.readOrNot= "✓ Read Already";
  }
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(myLibrary));
}

const readButton = document.querySelector(".read");
document.querySelectorAll(".read").forEach(button => {
  button.addEventListener("click", function(event)
  {
    readButton.backgroundColor = "blue";
    readButton.backgroundColor  = "yellow";
    const card = event.target.closest("[data-id]");
    const id = card.dataset.id;

    const book = myLibrary.find(b => b.id === id);

    if (book)
    {
    book.toggleReadStatus(event.target);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(myLibrary));
    event.target.textContent = book.readOrNot;

    if (book.readOrNot.includes("✓")) {
      event.target.style.backgroundColor = "#DAA520";
      event.target.style.color = "#3E2723";
      event.target.style.borderColor = "#DAA520";
    }
    else if (book.readOrNot.includes("×")) {
      event.target.style.backgroundColor = "#8B4513";
      event.target.style.backgroundColor = "#FFD700";
      event.target.style.borderColor = "#8B4513";
    }
    else
    {
      event.target.style.backgroundColor = "#CD853F";
      event.target.style.color = "white";
      event.target.style.borderColor = "#CD853F";
    }
    }
  });
});