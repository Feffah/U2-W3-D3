let books = [];


const getBooks = () => {

    fetch("https://striveschool-api.herokuapp.com/books")
        .then(response => {

            if (response.ok) {
                return response.json();
            } else {
                throw new Error("Non siamo riusciti a reperire i dati");
            }
        }).then(jsonResponse => {
            const row = document.querySelector(".row");

            jsonResponse.forEach(book => {
                const col = document.createElement("div");
                col.className = "col-lg-4 col-md-6 col-xl-3";


                const card = document.createElement("div");
                card.className = "card";
                const cardImg = document.createElement("img");
                cardImg.className = "card-img-top";
                cardImg.src = book.img;

                const cardBody = document.createElement("div");
                cardBody.className = "card-body";
                const cardTitle = document.createElement("h5");
                cardTitle.className = "card-title";
                cardTitle.innerText = book.title;
                const cardText = document.createElement("p");
                cardText.className = "card-text";
                cardText.innerText = `€ ${book.price}`;

                const divDeleteButton = document.createElement("div");
                divDeleteButton.className = "d-flex justify-content-between";
                const deleteButton = document.createElement("button");
                deleteButton.innerText = "Scarta";
                deleteButton.className = "btn btn-danger";
                deleteButton.onclick = () => {
                    card.remove()

                }

                const buyButton = document.createElement("button");
                buyButton.innerText = "Compra Ora";
                buyButton.className = "btn btn-success";
                buyButton.onclick = () => {
                    books.push(book)
                    localStorage.setItem("books", JSON.stringify(books))
                    const cart = document.getElementById("cart")
                    const cartProduct = document.createElement("li");
                    cartProduct.innerText = `${book.title} € ${book.price}`

                    const deleteFromCart = document.createElement("button");
                    deleteFromCart.className = "btn btn-danger mx-2";
                    deleteFromCart.innerText = "X"

                    cartProduct.append(deleteFromCart)
                    cart.append(cartProduct);

                }


                divDeleteButton.append(deleteButton, buyButton)
                cardBody.append(cardTitle, cardText, divDeleteButton);
                card.append(cardImg, cardBody);



                col.appendChild(card);
                row.appendChild(col);
            });
        })
        .catch(error => {
            console.error(error);

        })
        .finally(() => {
            console.log("io vengo eseguito comunque");
        });
}



window.addEventListener("DOMContentLoaded", () => {
    if (localStorage.getItem("books")) {
        books = JSON.parse(localStorage.getItem("books"))
        console.log(books)
    }

    getBooks()
})