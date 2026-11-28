
const characters = {
    Naruto: {
        name: "Naruto Uzumaki",
        description: "A young ninja who dreams of becoming Hokage.",
        image: "https://placehold.co/300x300/orange/white?text=Naruto"
    },

    Luffy: {
        name: "Monkey D. Luffy",
        description: "A cheerful pirate who dreams of becoming the Pirate King.",
        image: "https://placehold.co/300x300/red/white?text=Luffy"
    },

    Pikachu: {
        name: "Pikachu",
        description: "A friendly electric-type Pokemon.",
        image: "https://placehold.co/300x300/yellow/black?text=Pikachu"
    },

    Goku: {
        name: "Son Goku",
        description: "A powerful fighter who loves training and protecting Earth.",
        image: "https://placehold.co/300x300/blue/white?text=Goku"
    }
};

function showCharacter() {
    const input = document.getElementById("characterName").value.trim();
    const display = document.getElementById("characterDisplay");

    const character = Object.values(characters).find(
        c => c.name.toLowerCase() === input.toLowerCase()
    );

    if (character) {
        display.innerHTML = `
            <div class="character-card">
                <img src="${character.image}" alt="${character.name}">
                <h2>${character.name}</h2>
                <p>${character.description}</p>
            </div>
        `;
    } else {
        display.innerHTML = "<p>Character not found! Try Naruto, Luffy, Pikachu, or Goku.</p>";
    }
}
