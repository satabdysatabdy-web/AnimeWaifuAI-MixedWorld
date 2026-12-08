
const characterInput = document.getElementById("character");
const outfitInput = document.getElementById("outfit");
const settingInput = document.getElementById("setting");
const generateButton = document.getElementById("generate");
const statusText = document.getElementById("status");
const resultImage = document.getElementById("result");

generateButton.addEventListener("click", async () => {
  const character = characterInput.value.trim();
  const outfit = outfitInput.value.trim();
  const setting = settingInput.value.trim();

  if (!character) {
    statusText.textContent = "Please describe your character first.";
    return;
  }

  generateButton.disabled = true;
  statusText.textContent = "Generating your anime character... Please wait.";
  resultImage.style.display = "none";
  resultImage.removeAttribute("src");

  try {
    const response = await fetch("/api/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        character,
        outfit,
        setting
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Image generation failed.");
    }

    resultImage.src = data.image;
    resultImage.style.display = "block";
    statusText.textContent = "Your anime character is ready! ✨";

  } catch (error) {
    statusText.textContent = error.message;
  } finally {
    generateButton.disabled = false;
  }
});
