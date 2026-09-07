const bar = document.getElementById("bar");
const close = document.getElementById("close");
const nav = document.getElementById("navbar");
const shopButton = document.querySelector(".shopbtn");

if (bar) {
  bar.addEventListener("click", () => {
    nav.classList.add("active");
  });
}

if (close) {
  close.addEventListener("click", () => {
    nav.classList.remove("active");
  });
}

if (shopButton) {
  shopButton.addEventListener("click", function () {
    window.location.href = "shop.html";
  });
}

// ADD TO CART - sproduct.html
document.addEventListener("DOMContentLoaded", function () {
  const addToCartBtn = document.querySelector("button.normal");
  if (addToCartBtn && window.location.pathname.includes("sproduct.html")) {
    addToCartBtn.addEventListener("click", function () {
      const title = document.querySelector(".single-pro-details h4").innerText;
      const price = document.querySelector(".single-pro-details h2").innerText;
      const imgSrc = document.getElementById("MainImg").src;
      const quantity = document.querySelector(
        ".single-pro-details input[type='number']"
      ).value;

      const product = {
        title,
        price,
        imgSrc,
        quantity,
      };

      // Get cart from localStorage or initialize empty array
      let cart = JSON.parse(localStorage.getItem("cart")) || [];
      cart.push(product);
      localStorage.setItem("cart", JSON.stringify(cart));
      alert("Item added to cart!");
      window.location.href = "cart.html";
    });
  }

  // DISPLAY CART ITEMS - cart.html
  if (window.location.pathname.includes("cart.html")) {
    const cartTableBody = document.querySelector("tbody");
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (cart.length > 0) {
      cartTableBody.innerHTML = ""; // Clear hardcoded rows
      cart.forEach((item, index) => {
        const row = document.createElement("tr");
        row.innerHTML = `
          <td><a href="#" class="remove" data-index="${index}"><i class="far fa-times-circle"></i></a></td>
          <td><img src="${item.imgSrc}" alt=""></td>
          <td>${item.title}</td>
          <td>${item.price}</td>
          <td><input type="number" value="${item.quantity}" disabled></td>
          <td>${item.price}</td>
        `;
        cartTableBody.appendChild(row);
      });
    }

    // REMOVE ITEM FROM CART
    cartTableBody.addEventListener("click", function (e) {
      if (e.target.classList.contains("fa-times-circle")) {
        const index = e.target.closest("a").getAttribute("data-index");
        cart.splice(index, 1); // Remove item from array
        localStorage.setItem("cart", JSON.stringify(cart));
        window.location.reload();
      }
    });
  }
});

document.addEventListener("DOMContentLoaded", function () {
  if (window.location.pathname.includes("cart.html")) {
    const cartTableBody = document.querySelector("tbody");
    const cartAddSection = document.getElementById("cart-add");
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (cart.length === 0) {
      // Hide cart table and totals
      cartTableBody.innerHTML = "";
      cartTableBody.parentElement.style.display = "none";
      cartAddSection.style.display = "none";

      // Show empty message
      // const emptyMsg = document.createElement("div");
      // emptyMsg.innerHTML = `<h2 style="text-align: center; padding: 50px;">Your cart is empty</h2>`;
      // document.getElementById("cart").appendChild(emptyMsg);
    } else {
      // Remove hardcoded rows
      cartTableBody.innerHTML = "";
      cart.forEach((item, index) => {
        const row = document.createElement("tr");
        row.innerHTML = `
          <td><a href="#" class="remove" data-index="${index}"><i class="far fa-times-circle"></i></a></td>
          <td><img src="${item.imgSrc}" alt=""></td>
          <td>${item.title}</td>
          <td>${item.price}</td>
          <td><input type="number" value="${item.quantity}" disabled></td>
          <td>${item.price}</td>
        `;
        cartTableBody.appendChild(row);
      });

      // Remove handler
      cartTableBody.addEventListener("click", function (e) {
        if (e.target.classList.contains("fa-times-circle")) {
          const index = e.target.closest("a").getAttribute("data-index");
          cart.splice(index, 1);
          localStorage.setItem("cart", JSON.stringify(cart));
          window.location.reload();
        }
      });
    }
  }
});

// Product click logic on shop.html
document.addEventListener("DOMContentLoaded", function () {
  if (window.location.pathname.includes("shop.html")) {
    const productCards = document.querySelectorAll(".pro");

    productCards.forEach((card) => {
      card.addEventListener("click", function () {
        const img = card.querySelector("img").src;
        const title = card.querySelector(".des h5").innerText;
        const price = card.querySelector(".des h4").innerText;

        const selectedProduct = {
          img,
          title,
          price,
        };

        localStorage.setItem(
          "selectedProduct",
          JSON.stringify(selectedProduct)
        );
        window.location.href = "sproduct.html";
      });
    });
  }

  // On sproduct.html — load selected product
  if (window.location.pathname.includes("sproduct.html")) {
    const selected = JSON.parse(localStorage.getItem("selectedProduct"));

    if (selected) {
      document.getElementById("MainImg").src = selected.img;
      document.querySelector(".single-pro-details h4").innerText =
        selected.title;
      document.querySelector(".single-pro-details h2").innerText =
        selected.price;
    }
  }
});

document.addEventListener("DOMContentLoaded", function () {
  // Handle product clicks on index.html
  if (window.location.pathname.includes("index.html")) {
    const productCards = document.querySelectorAll(".pro");

    productCards.forEach((card) => {
      card.addEventListener("click", function () {
        const img = card.querySelector("img").src;
        const title = card.querySelector(".des h5").innerText;
        const price = card.querySelector(".des h4").innerText;

        const selectedProduct = {
          img,
          title,
          price,
        };

        localStorage.setItem(
          "selectedProduct",
          JSON.stringify(selectedProduct)
        );
        window.location.href = "sproduct.html";
      });
    });
  }

  // Handle loading product on sproduct.html
  if (window.location.pathname.includes("sproduct.html")) {
    const selected = JSON.parse(localStorage.getItem("selectedProduct"));
    if (selected) {
      document.getElementById("MainImg").src = selected.img;
      document.querySelector(".single-pro-details h4").innerText =
        selected.title;
      document.querySelector(".single-pro-details h2").innerText =
        selected.price;
    }
  }
});

document.addEventListener("DOMContentLoaded", function () {
  if (window.location.pathname.includes("cart.html")) {
    const cartTableBody = document.querySelector("tbody");
    const cartAddSection = document.getElementById("cart-add");
    const subtotalDisplay = document.getElementById("subtotal");
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (cart.length === 0) {
      cartTableBody.innerHTML = "";
      cartTableBody.parentElement.style.display = "none";
      cartAddSection.style.display = "none";

      const emptyMsg = document.createElement("div");
      emptyMsg.innerHTML = `<h2 style="text-align: center; padding: 50px;">Your cart is empty</h2>`;
      document.getElementById("cart").appendChild(emptyMsg);
    } else {
      let total = 0;
      cartTableBody.innerHTML = "";

      cart.forEach((item, index) => {
        const price = parseFloat(item.price.replace(/[^0-9.]/g, ""));
        const quantity = parseInt(item.quantity);
        const subtotal = price * quantity;
        total += subtotal;

        const row = document.createElement("tr");
        row.innerHTML = `
          <td><a href="#" class="remove" data-index="${index}"><i class="far fa-times-circle"></i></a></td>
          <td><img src="${item.imgSrc}" alt=""></td>
          <td>${item.title}</td>
          <td>${item.price}</td>
          <td><input type="number" value="${item.quantity}" disabled></td>
          <td>₹${subtotal.toFixed(2)}</td>
        `;
        cartTableBody.appendChild(row);
      });

      // Display total in element with id="subtotal"
      if (subtotalDisplay) {
        const totalCell = subtotalDisplay.querySelector("td:last-child");
        if (totalCell) {
          totalCell.textContent = `₹${total.toFixed(2)}`;
        }
      }

      // Remove item from cart
      cartTableBody.addEventListener("click", function (e) {
        if (e.target.classList.contains("fa-times-circle")) {
          const index = e.target.closest("a").getAttribute("data-index");
          cart.splice(index, 1);
          localStorage.setItem("cart", JSON.stringify(cart));
          window.location.reload();
        }
      });
    }
  }
});

document.addEventListener("DOMContentLoaded", function () {
  if (window.location.pathname.includes("cart.html")) {
    const checkoutButton = document.querySelector("#subtotal button.normal");

    if (checkoutButton) {
      checkoutButton.addEventListener("click", function () {
        window.location.href = "payment.html";
      });
    }
  }
});
document.addEventListener("DOMContentLoaded", function () {
  if (window.location.pathname.includes("cart.html")) {
    const checkoutButton = document.querySelector("#subtotal button.normal");

    if (checkoutButton) {
      checkoutButton.addEventListener("click", function () {
        window.location.href = "payment.html";
      });
    }
  }
});

//address.html
document.addEventListener("DOMContentLoaded", function () {
  const checkoutBtn = document.getElementById("proceed-checkout");
  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", function () {
      window.location.href = "address.html";
    });
  }
});

//checks if user login or not
document.addEventListener("DOMContentLoaded", function () {
  const isLoggedIn = localStorage.getItem("userLoggedIn") === "true";
  const userName = localStorage.getItem("userName");

  const cartIcon = document.getElementById("cart-icon");
  const loginBtn = document.getElementById("login-btn");
  const logoutBtn = document.getElementById("logout-btn");
  const userGreeting = document.getElementById("user-greeting");

  if (cartIcon && loginBtn && logoutBtn && userGreeting) {
    if (isLoggedIn) {
      cartIcon.style.display = "inline-block";
      loginBtn.style.display = "none";
      logoutBtn.style.display = "inline-block";

      // Greet user
      userGreeting.style.display = "inline-block";
      userGreeting.textContent = `Hi, ${userName}`;
    } else {
      cartIcon.style.display = "none";
      loginBtn.style.display = "inline-block";
      logoutBtn.style.display = "none";
      userGreeting.style.display = "none";
    }

    logoutBtn.addEventListener("click", function (e) {
      e.preventDefault();
      localStorage.clear();
      alert("You have been logged out.");
      window.location.reload();
    });
  }

  // ✅ If on cart.html and not logged in, redirect to login
  if (window.location.pathname.includes("cart.html") && !isLoggedIn) {
    alert("Please log in to view your cart.");
    window.location.href = "login.html";
  }
});
