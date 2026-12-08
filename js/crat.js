"use strict";
const cartProductsEl = document.querySelector("#cartProducts");
const totalProductsEl = document.querySelector("#totalProducts");
const totalPriceEl = document.querySelector("#totalPrice");
const cartData = JSON.parse(localStorage.getItem("cart")) || [];
cartData?.map((pr) => {
  cartProductsEl.innerHTML += `
    <div class="flex items-center gap-5 border-b border-gray-200 pb-5">
      <img 
        src="${pr?.image}"
        class="w-24 h-24 object-contain"
        alt="${pr?.title}"
      >
      <div class="flex-1">
        <h3 class="font-bold text-gray-800">
          ${pr?.title}
        </h3>
        <p class="text-[#8b83ff] font-bold mt-3">
          $${pr?.price}
        </p>
        <button 
  class="removeProduct bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
  data-id="${pr?.id}">
  Remove
</button>
      </div>
    </div>
  `;
});
const removeBtns = document.querySelectorAll(".removeProduct");
removeBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const newCart = cartData.filter((pr) => {
      return pr.id !== Number(btn.dataset.id);
    });

    localStorage.setItem("cart", JSON.stringify(newCart));

    location.reload();
  });
});
totalProductsEl.innerText = cartData.length;
const totalPrice = cartData.reduce((sum, pr) => {
  return sum + pr.price;
}, 0);
totalPriceEl.innerText = `$${totalPrice.toFixed(2)}`;