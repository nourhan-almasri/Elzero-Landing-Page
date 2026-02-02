
document.addEventListener("DOMContentLoaded", function (){

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href"))
      .scrollIntoView({ behavior: "smooth" });
  });
});



document.querySelectorAll(".box").forEach(box => {
  box.addEventListener("click", () => {
    const img = box.querySelector("img");

    const overlay = document.createElement("div");
    overlay.className = "popup-overlay";

    const closeBtn = document.createElement("span");
    closeBtn.className = "close-btn";
    closeBtn.textContent = "×";

    const popupImg = document.createElement("img");
    popupImg.src = img.src;

    overlay.appendChild(closeBtn);
    overlay.appendChild(popupImg);
    document.body.appendChild(overlay);

    closeBtn.onclick = () => overlay.remove();
    overlay.onclick = e => {
      if (e.target === overlay) overlay.remove();
    };
  });
});



const skills = document.querySelector(".our-skills");
const spans = document.querySelectorAll(".the-progress span");

window.addEventListener("scroll", () => {
  if (window.scrollY >= skills.offsetTop - 300) {
    spans.forEach(span => {
      span.style.width = span.dataset.width;
    });
  }
});

const stats = document.querySelector(".stats");
const numbers = document.querySelectorAll(".stats .number");
let started = false;

window.addEventListener("scroll", () => {
  if (window.scrollY >= stats.offsetTop - 300 && !started) {
    numbers.forEach(num => startCount(num));
    started = true;
  }
});


const listItems = document.querySelectorAll(".videos li");
const previewImg = document.querySelector(".preview img");
const previewText = document.querySelector(".preview .info");

listItems.forEach(li => {
  li.addEventListener("click", () => {

    listItems.forEach(item => item.classList.remove("active"));
    li.classList.add("active");

    previewImg.src = li.dataset.img;
    previewText.textContent = li.childNodes[0].textContent.trim();
  });
});




function startCount(el) {
  let goal = parseInt(el.textContent.replace("K","000"));
  let current = 0;

  let increment = Math.ceil(goal / 100); 
  let counter = setInterval(() => {
    current += increment;
    if (current >= goal) {
      el.textContent = goal;
      clearInterval(counter);
    } else {
      el.textContent = current;
    }
  }, 20);
  







document.querySelector(".submit").onclick = e => {
  const inputs = document.querySelectorAll(".discount .input");
  let valid = true;

  inputs.forEach(input => {
    if (input.value === "") {
      valid = false;
      input.style.border = "2px solid red";
    }
  });

  if (!valid) e.preventDefault();
};
}




});