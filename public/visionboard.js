const board = document.getElementById("board");
const addNoteBtn = document.getElementById("addNoteBtn");
const addImageBtn = document.getElementById("addImageBtn");
const addQuoteBtn = document.getElementById("addQuoteBtn");
const saveBtn = document.getElementById("saveBtn");
const clearBtn = document.getElementById("clearBtn");


const colors = ["color1", "color2", "color3", "color4", "color5", "color6"];


const sampleImages = ["slika1.png", "slika2.png", "slika3.png", "slika4.png"];

const sampleQuotes = [
  "“Svaka dovoljno napredna tehnologija jednaka je magiji.” – Arthur C. Clarke",
  "“Tehnologija je riječ koja opisuje nešto što još ne funkcioniše.” – Douglas Adams",
  "“Zajednice već postoje. Samo im treba pomoći da budu bolje.” – Mark Zuckerberg"
];

function randomPosition(el) {
  const boardRect = board.getBoundingClientRect();
  el.style.left = Math.random() * (boardRect.width - 150) + "px";
  el.style.top = Math.random() * (boardRect.height - 150) + "px";
}


function makeDraggable(el) {
  let offsetX, offsetY;

  const delBtn = document.createElement("button");
  delBtn.textContent = "×";
  delBtn.className = "delete-btn";
  el.appendChild(delBtn);

  delBtn.addEventListener("click", e => {
    e.stopPropagation();
    el.remove();
  });

  el.addEventListener("mousedown", dragStart);

  function dragStart(e) {
    if (e.target === delBtn) return;
    offsetX = e.clientX - el.offsetLeft;
    offsetY = e.clientY - el.offsetTop;
    document.addEventListener("mousemove", drag);
    document.addEventListener("mouseup", dragEnd);
  }

  function drag(e) {
    e.preventDefault();
    el.style.left = e.clientX - offsetX + "px";
    el.style.top = e.clientY - offsetY + "px";
  }

  function dragEnd() {
    document.removeEventListener("mousemove", drag);
    document.removeEventListener("mouseup", dragEnd);
  }
}

addNoteBtn.addEventListener("click", () => {
  const note = document.createElement("div");
  note.className = "note " + colors[Math.floor(Math.random() * colors.length)];
  note.contentEditable = "true";
  note.textContent = "Napiši nešto...";

  makeDraggable(note);
  randomPosition(note);
  board.appendChild(note);
});


addImageBtn.addEventListener("click", () => {
  const div = document.createElement("div");
  div.className = "pinned-img";

  const img = document.createElement("img");
  img.src = sampleImages[Math.floor(Math.random() * sampleImages.length)];
  div.appendChild(img);

  makeDraggable(div);
  randomPosition(div);
  board.appendChild(div);
});

addQuoteBtn.addEventListener("click", () => {
  const q = document.createElement("div");
  q.className = "quote";
  q.contentEditable = "true";
  q.textContent = sampleQuotes[Math.floor(Math.random() * sampleQuotes.length)];

  makeDraggable(q);
  randomPosition(q);
  board.appendChild(q);
});

saveBtn.addEventListener("click", saveBoard);

function saveBoard() {
  const items = [];
  document.querySelectorAll("#board > div").forEach(el => {
    items.push({
      className: el.className,
      html: el.innerHTML,
      left: el.style.left,
      top: el.style.top
    });
  });
  localStorage.setItem("visionBoardItems", JSON.stringify(items));
  alert("Ploča snimljena!");
}

function loadBoard() {
  const data = localStorage.getItem("visionBoardItems");
  if (!data) return;

  const items = JSON.parse(data);
  items.forEach(item => {
    const div = document.createElement("div");
    div.className = item.className;
    div.innerHTML = item.html;
    div.style.left = item.left;
    div.style.top = item.top;

    makeDraggable(div);
    board.appendChild(div);
  });
}

loadBoard();

clearBtn.addEventListener("click", () => {
  if (confirm("Očistiti ploču?")) {
    board.innerHTML = "";
    localStorage.removeItem("visionBoardItems");
  }
});
