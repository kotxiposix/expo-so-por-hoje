const gallery = document.querySelector("[data-visit]");
const works = Array.from(gallery.querySelectorAll(".visit-work"));
const controls = gallery.querySelector(".visit-controls");
const previous = controls.querySelector("[data-previous]");
const next = controls.querySelector("[data-next]");
const progress = controls.querySelector("[data-progress]");
const select = controls.querySelector("[data-works]");
const lightbox = document.querySelector(".visit-lightbox");
const enlargedImage = lightbox.querySelector("img");
let current = 0;

works.forEach((work) => {
  select.add(new Option(work.querySelector("h2").textContent, work.id));
});

function showWork(index, updateAddress = false) {
  if (index < 0 || index >= works.length) return;

  current = index;
  const work = works[current];
  works.forEach((item) => { item.hidden = item !== work; });
  select.value = work.id;
  progress.textContent = `${current + 1} de ${works.length}`;
  previous.setAttribute("aria-disabled", String(current === 0));
  next.setAttribute("aria-disabled", String(current === works.length - 1));

  if (updateAddress && location.hash !== `#${work.id}`) {
    history.pushState(null, "", `#${work.id}`);
  }
}

function showWorkFromAddress() {
  const index = works.findIndex((work) => `#${work.id}` === location.hash);
  showWork(Math.max(0, index));
}

previous.addEventListener("click", () => showWork(current - 1, true));
next.addEventListener("click", () => showWork(current + 1, true));
select.addEventListener("change", () => showWork(select.selectedIndex, true));
window.addEventListener("hashchange", showWorkFromAddress);

if (typeof lightbox.showModal === "function") {
  gallery.addEventListener("click", (event) => {
    const link = event.target.closest(".visit-art");
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    enlargedImage.src = link.href;
    enlargedImage.alt = link.querySelector("img").alt;
    lightbox.showModal();
  });
}

showWorkFromAddress();
controls.hidden = false;
