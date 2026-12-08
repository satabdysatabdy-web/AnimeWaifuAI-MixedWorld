const characters = [
  {
    id: 1,
    name: "Elara Moon",
    age: 32,
    race: "Elf",
    role: "Elf Queen",
    world: "Fantasy",
    personality: "Kind, intelligent, brave",
    power: "Moon Magic",
    description: "An elegant adult elf queen with silver hair and magical powers."
  },
  {
    id: 2,
    name: "Mira Storm",
    age: 35,
    race: "Human",
    role: "Warrior",
    world: "Fantasy",
    personality: "Strong, loyal, confident",
    power: "Lightning Sword",
    description: "A powerful warrior who protects her kingdom."
  },
  {
    id: 3,
    name: "Aria Flame",
    age: 30,
    race: "Dragonkin",
    role: "Dragon Queen",
    world: "Fantasy",
    personality: "Proud, protective, fearless",
    power: "Dragon Fire",
    description: "A dragon queen with red hair and fiery magic."
  },
  {
    id: 4,
    name: "Luna Star",
    age: 31,
    race: "Human",
    role: "Mage",
    world: "Modern",
    personality: "Friendly, clever, curious",
    power: "Star Magic",
    description: "A modern city mage who studies ancient magic."
  },
  {
    id: 5,
    name: "Freya Iron",
    age: 38,
    race: "Dwarf",
    role: "Blacksmith Queen",
    world: "Fantasy",
    personality: "Honest, strong, practical",
    power: "Earth Magic",
    description: "A master blacksmith and ruler of a dwarven kingdom."
  },
  {
    id: 6,
    name: "Sylvia Night",
    age: 33,
    race: "Vampire",
    role: "Vampire Queen",
    world: "Dark Fantasy",
    personality: "Mysterious, elegant, loyal",
    power: "Shadow Magic",
    description: "A vampire queen who guards an ancient castle."
  },
  {
    id: 7,
    name: "Rhea Wild",
    age: 29,
    race: "Beastkin",
    role: "Ranger",
    world: "Fantasy",
    personality: "Energetic, brave, playful",
    power: "Nature Magic",
    description: "A beastkin ranger who protects enchanted forests."
  },
  {
    id: 8,
    name: "Nadia Rose",
    age: 36,
    race: "Human",
    role: "Doctor",
    world: "Modern",
    personality: "Caring, calm, intelligent",
    power: "Healing",
    description: "A doctor who secretly uses healing magic."
  },
  {
    id: 9,
    name: "Vera Frost",
    age: 34,
    race: "Ice Spirit",
    role: "Ice Queen",
    world: "Fantasy",
    personality: "Quiet, wise, gentle",
    power: "Ice Magic",
    description: "A magical queen who rules a frozen kingdom."
  },
  {
    id: 10,
    name: "Kira Shadow",
    age: 30,
    race: "Demon",
    role: "Demon Knight",
    world: "Dark Fantasy",
    personality: "Independent, brave, protective",
    power: "Dark Flame",
    description: "An adult demon knight searching for peace."
  }
];

for (let i = 11; i <= 100; i++) {
  characters.push({
    id: i,
    name: `World Heroine ${i}`,
    age: 30 + (i % 16),
    race: ["Elf", "Human", "Demon", "Dragonkin", "Beastkin"][i % 5],
    role: ["Queen", "Warrior", "Mage", "Doctor", "Adventurer"][i % 5],
    world: ["Fantasy", "Modern", "Dark Fantasy"][i % 3],
    personality: "Brave, friendly, intelligent",
    power: ["Fire Magic", "Ice Magic", "Healing", "Dragon Power", "Shadow Magic"][i % 5],
    description: "An original fictional adult anime heroine."
  });
}

if (typeof window !== "undefined") {
  window.characters = characters;
    }
