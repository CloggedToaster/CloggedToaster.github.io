
fetch("/components/navbar.html")
  .then(response => response.text())
  .then(data => {
    document.getElementById("navbar").innerHTML = data;
  });

window.addEventListener("DOMContentLoaded", () => {
  document.addEventListener("keydown", (event) => {
    if (event.shiftKey && event.key.toLowerCase() === "q") {
      event.preventDefault();
      alert("It worked!")
    }

    if(event.shiftKey && event.key === "?") {
      event.preventDefault();
      alert("SHIFT + Q");
    }

  });
});




async function loadPoem() {
    try {
        const response = await fetch("data/poems.json");
        if (!response.ok) {
            throw new Error("Could not load poems.json");
        }

        const data = await response.json();
        const numberOfPoems = data.poems.length;
        const randomIndex = Math.floor(Math.random() * numberOfPoems);
        const poem = data.poems.find(
            poem => poem.id === (randomIndex + 1)
        );

        if (!poem) {
            throw new Error("Poem not found");
        }

        renderPoem(poem);

    } catch (error) {
        console.error("Error loading poem:", error);
    }
}

function renderPoem(poem) {
    const container = document.getElementById("poem-container");

    const heading = document.createElement("h2");
    heading.className = "space-mono-bold";

    const [year, month, day] = poem.date.split("-");
    heading.textContent = `${poem.title}\n${month}.${day}.${year}`;

    container.appendChild(heading);

    poem.content.forEach(stanza => {
        const paragraph = document.createElement("p");
        paragraph.className = "space-mono-regular";

        stanza.forEach((line, index) => {
            paragraph.appendChild(document.createTextNode(line));

            if (index < stanza.length - 1) {
                paragraph.appendChild(document.createElement("br"));
            }
        });

        container.appendChild(paragraph);
    });
}

loadPoem();