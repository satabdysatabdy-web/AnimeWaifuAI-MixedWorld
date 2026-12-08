const characterInput = document.getElementById("character");
const outfitInput = document.getElementById("outfit");
const settingInput = document.getElementById("setting");
const generateButton = document.getElementById("generate");
const statusText = document.getElementById("status");
const resultImage = document.getElementById("result");

generateButton.addEventListener("click", async () => {
  const character = characterInput.value.trim();

  if (!character) {
    statusText.textContent = "Describe your character first!";
    return;
  }

  generateButton.disabled = true;
  statusText.textContent = "Generating image...";

  try {
    const response = await fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        character,
        outfit: outfitInput.value,
        setting: settingInput.value
      })
    });

    const data = await response.json();
    if (!response.ok) throw new Error(data.error);

    resultImage.src = data.image;
    resultImage.style.display = "block";
    statusText.textContent = "Image created! ✨";
  } catch (error) {
    statusText.textContent = error.message || "Something went wrong.";
  } finally {
    generateButton.disabled = false;
  }
});

// Display character collection
const list = document.getElementById("characterList");
const search = document.getElementById("search");

function showCharacters(query = "") {
  list.innerHTML = "";

  const filtered = (window.characters || []).filter(c =>
    `${c.name} ${c.race} ${c.role} ${c.world}`
      .toLowerCase().includes(query.toLowerCase())
  );

  filtered.forEach(c => {
    const card = document.createElement("div");
    card.className = "character-card";

    const title = document.createElement("h3");
    title.textContent = c.name;

    const details = document.createElement("p");
    details.textContent =
      `Age: ${c.age} | ${c.race} | ${c.role} | ${c.world}`;

    const power = document.createElement("p");
    power.textContent = `Power: ${c.power}`;

    const button = document.createElement("button");
    button.textContent = "Choose Character";
    button.addEventListener("click", () => {
      characterInput.value = c.description;
      outfitInput.value = "Beautiful fully clothed fantasy outfit";
      settingInput.value = c.world;
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    card.append(title, details, power, button);
    list.appendChild(card);
  });
}

search.addEventListener("input", () => showCharacters(search.value));
showCharacters();
