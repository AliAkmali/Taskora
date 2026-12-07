"use strict";
const sectionEl = document.querySelector(".productItems");
// const navEl=document.querySelector(".navBtn")
// const atag=document.createElement("a");
// backBtn.textContent="Go Back Home";
// navEl.prepend(backBtn);
(async () => {
  try {
    const res = await fetch("https://fakestoreapi.com/products");
    if (!res.ok) {
      throw new Error("Failed to Fetch");
    }
    const data = await res.json();
    console.log(data);

    data?.map((pr) => {
      sectionEl.innerHTML += `
    <div class="bg-[#ffffff] rounded-2xl overflow-hidden shadow-md border border-[#e5e5eb] hover:shadow-xl hover:-translate-y-2 transition-all duration-500">
      <div class="bg-[#f5f5fa] p-5">
        <img 
          class="w-full h-[200px] object-contain"
          src="${pr?.image}"
          alt="${pr?.title}"
        >
      </div>
      <div class="p-5">
        <h3 class="text-[#171a2e] font-bold text-base line-clamp-2 h-12">
          ${pr?.title}
        </h3>
        <div class="flex items-center justify-between mt-5">
          <span class="text-[#8b83ff] font-bold text-xl">
            $${pr?.price}
          </span>
          <button class="bg-[#171a2e] text-white px-4 py-2 rounded-lg hover:bg-[#8b83ff] transition-all duration-300">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  `;
    });
  } catch (error) {
    console.log(error);
  }
})();