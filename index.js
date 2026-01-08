
let xp = 0;
let health = 100;
let gold = 50;
let currentweapon = 0;
let fighting;
let monsterhealth;
let inventory = ["stick"];

const button1 = document.querySelector("#button1");
const button2 = document.querySelector("#button2");
const button3 = document.querySelector("#button3");
const text = document.querySelector("#text");
const xptext = document.querySelector("#xpText");
const healthtext = document.querySelector("#healthText");
const goldtext = document.querySelector("#goldText");
const monsterStats = document.querySelector("#monsterStats");
const monsterName = document.querySelector("#monsterName");
const monsterHealth = document.querySelector("#monsterHealth");

const weapons = [];
weapons.push({ name: "stick", power: 5 });
weapons.push({ name: "dagger", power: 30 });
weapons.push({ name: "claw hammer", power: 50 });
weapons.push({ name: "sword", power: 100 });


const monsters = [];
monsters.push({ name: "slime", level: 2, health: 15 });
monsters.push({ name: "fanged beast", level: 8, health: 60 });
monsters.push({ name: "dragon", level: 20, health: 300 });


const locations = [
  {
    name: "town square",
    "button text": ["go to store", "go to cave", "fight dragon"],
    "button functions": [goStore, goCave, fightDragon],
    text: 'you are in town square. you see a sign that says "store".'
  },
  {
    name: "store",
    "button text": ["buy 10 health (10 gold)", "buy weapon (30 gold)", "go to town square"],
    "button functions": [buyHealth, buyWeapon, goTown],
    text: "you enter the store."
  },
  {
    name: "cave",
    "button text": ["fight slime", "fight fanged beast", "go to town square"],
    "button functions": [fightSlime, fightBeast, goTown],
    text: "you enter the cave. you see some monsters."
  },
  {
    name: "fight",
    "button text": ["attack", "Dodge", "Run"],
    "button functions": [attack, dodge, goTown],
    text: "you are fighting a monster."
  },
{
  name: "kill monster",
  "button text":["go to town square", "go to town square", "go to town square"],
  "button functions": [goTown, goTown,easterEgg],
  text: 'the monster screams "fuck!" as it dies. you gain experience points and find gold.'
},
{
  name: "lose",
  "button text": ["REPLAY", "REPLAY", "REPLAY"],
  "button functions": [restart, restart, restart],
  text: "you lose!."
},
{
  name: "win",
  "button text": ["REPLAY", "REPLAY", "REPLAY"],
  "button functions": [restart, restart, restart],
  text: "you defeat the dragon! YOU WIN THE GAME!"
},
{
  name: "easter egg",
  "button text": ["2", "8", "go to town square"],
  "button functions": [pickTwo, pickEight, goTown],
  text: "you find a secret game. pick a number above. ten numbers will be randomly chosen between 0 and 10. if the number you choose matches one of the random numbers,you win!"
}

]

button1.onclick = goStore;
button2.onclick = goCave;
button3.onclick = fightDragon;

function update(location) {
  monsterStats.style.display = "none";
  button1.innerText = location["button text"][0];
  button2.innerText = location["button text"][1];
  button3.innerText = location["button text"][2];
  button1.onclick = location["button functions"][0];
  button2.onclick = location["button functions"][1];
  button3.onclick = location["button functions"][2];
  text.innerText = location.text;
}

function goTown() {
  update(locations[0]);
}

function goStore() {
  update(locations[1]);
}

function goCave() {
  update(locations[2]);
}

function fightDragon() {
  console.log("Fighting dragon");
}

function buyHealth() {
  if (gold >= 10) {
    gold -= 10;
    health = Math.min(health + 10, 100);
    goldtext.innerText = gold;
    healthtext.innerText = health;
    text.innerText = "you feel healthier (+10).";
  } else {
    text.innerText = "not enough gold to buy health";
  }
}

function buyWeapon() {
  if (currentweapon < weapons.length - 1) {
    if (gold >= 30) {
      gold -= 30;
      currentweapon++;
      goldtext.innerText = gold;
      const newWeapon = weapons[currentweapon].name;
      inventory.push(newWeapon);
      text.innerText = "you now have a " + newWeapon + ".";
      text.innerText += " In your inventory you have: " + inventory.join(", ");
    } else {
      text.innerText = "not enough gold to buy weapon";
    }
  } else {
    text.innerText = "you already have the most powerful weapon!";
    button2.innerText = "sell weapon for 15 gold";
    button2.onclick = sellWeapon;
  }
}

function sellWeapon() {
  if (inventory.length > 1) {
    gold += 15;
    goldtext.innerText = gold;
    const sold = inventory.pop();
    if (currentweapon > 0) currentweapon--;
    text.innerText = "you sold a " + sold + ".";
    text.innerText += " In your inventory you have: " + inventory.join(", ");
    button2.innerText = "buy weapon (30 gold)";
    button2.onclick = buyWeapon;
  } else {
    text.innerText = "don't sell your only weapon!";
  }
}

function fightSlime() {
    fighting = 0;
    goFight();
}

function fightBeast() {
    fighting = 1;
    goFight();
}

function fightDragon() {
    fighting = 2;
    goFight();
}

function goFight() {
  update(locations[3]);
  monsterhealth = monsters[fighting].health;
  monsterStats.style.display = "block";
    monsterName.innerText = monsters[fighting].name;
    monsterHealth.innerText = monsterhealth;

}

function attack() {
  text.innerText = "The " + monsters[fighting].name + " attacks.";
  text.innerText += " You attack it with your " + weapons[currentweapon].name + ".";


  if (isMonsterHit()) {
    health -= getMonsterAttackValue(monsters[fighting].level);
  } else {
    text.innerText += " You miss.";
  }
  monsterhealth -= weapons[currentweapon].power + Math.floor(Math.random() * xp / 4);
  healthtext.innerText = health;
  monsterHealth.innerText = monsterhealth;
  if (health <= 0) {
    lose();
  } else if (monsterhealth <= 0) {
    fighting === 2 ? winGame() : defeatMonster();
  }

  if (Math.random() <= .1 && inventory.length !== 1) {
    text.innerText += "your " + inventory.pop() + " breaks.";
    currentweapon--;
  }
}

function getMonsterAttackValue(level) {
  let hit = (level * 5) - Math.floor(Math.random() * xp);
  console.log(hit);
  return hit;
}

function isMonsterHit() {
  return Math.random() > .8 || health < 20;
}

function dodge() {
  text.innerText = "you dodge the attack from the " + monsters[fighting].name + ".";
}

function defeatMonster() {
    gold += Math.floor(monsters[fighting].level * 6.7);
    xp += monsters[fighting].level;
    goldtext.innerText = gold;
    xptext.innerText = xp;
    update(locations[4]);

}
function lose() {
    update(locations[5]);
}


function winGame() {
    update(locations[6]);
}

function restart() {
    xp = 0;
    health = 100;
    gold = 50;
    currentweapon = 0;
    fighting;
    monsterhealth;
    inventory = ["stick"];
    goldtext.innerText = gold;
    healthtext.innerText = health;
    xptext.innerText = xp;
    goTown();
}


function easterEgg() {
    update(locations[7]);
}

function pickTwo() {
  pickTwo(2);
}

function pickEight() {
  pickEight(8);
}

function pick(guess) {
    let numbers = [];
    while (numbers.length < 10) {
      numbers.push(Math.floor(Math.random() * 11));
    }
    text.innerText = "you picked " + guess + ". here are the random numbers:\n";
    
    for (let i = 0; i < 10; i++) {
      text.innerText += numbers[i] + "\n";
    }
    if (numbers.index0f(guess)!== -1){
      text.innerText += "Right! you win 20 gold!";
      gold += 20;
      goldtext.innerText = gold;
    } else {
      text.innerText += "Wrong! you lose 10 health!";
      health -= 10;
      healthtext.innerText = health;
      if (health <= 0) {
        lose();
      }   

    }
}