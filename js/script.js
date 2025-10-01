function characterFunction() {
  
  const character = {
    hairColor: 'black',
    eyeColor: 'blue',
    clothesColor: 'brown',
    goldCoins: 0,
    isDead: false,
    hasKey: true,
    position: {
      x: 0, 
      y: 0,
    },
    inventory: ['sword', 'shield', 'helmet', 'tunic', 'boots', 'map', 'flask', 'food']
  }
  // DOT NOTATION AND BRACKET NOTATION
  console.log(`CHARACTER POSITION X: ${character.position.x} and CHARACTER INVENTORY: ${character["inventory"]}`);

  
  const characterElements = Object.keys(character); 
  const characterValue = Object.values(character);
  console.log(characterElements,characterValue);
  
  const propertyCount = characterElements.length;
  const valueCount = characterValue.length;
  console.log(`HOW MANY CHARACTER ELEMENTS AND VALUES: ${propertyCount} and ${valueCount}`);
  
  const unorderedListProperty = document.getElementById('characterList');
  const unorderedListValue = document.getElementById('characterValues');
  for (let i = 0; i < character.length; i++) {
    characterElements = characterElements + "<li>" + character[i] + "</li>";
    characterValue = characterValue + "<li>" + character[i] + "</li>";
  }
  unorderedListProperty.innerHTML = characterElements;
  unorderedListValue.innerHTML = characterValue;
  
}

function chestFunction() {
  
  const chest = {
    isOpen: false,
    isLoched: false,
    coins: 10,
    // a "method" is a function inside a property (which is inside an obj)
    openChest: function() {
      if (!this.isOpen) {
        this.isOpen = true;
        this.coins = 0;
        console.log("Chest opened. Collect 10 coins");
      }
    }
  }
  
  const chestElements = Object.keys(chest);
  const chestValues = Object.values(chest);
  console.log(chestElements,chestValues);
  
  const numberOfElements = chestElements.length;
  const numerOfValues = chestValues.length;
  console.log(`HOW MANY CHEST ELEMENTS AND VALUES: ${numberOfElements} and ${numerOfValues}`);

  
  const unorderedListChestElem = document.getElementById('chestList');
  const unorderedListChestVal = document.getElementById('chestValues');
  for (let i = 0; i < chest.length; i++) {
    chestElements = chestElements + "<li>" + chest[i] + "</li>";
    chestValues = chestValues + "<li>" + chest[i] + "</li>";
  }
  unorderedListChestElem.innerHTML = chestElements;
  unorderedListChestVal.innerHTML = chestValues;
  
}

function myself() {
  
  const person = {
    name: "Danny",
    age: 38,
    // a "method" is a function inside a property (which is inside an obj)
    greet: function() {
      return (`Hello my name is ${this.name} and I am ${this.age} years old!`)
    }
  }
  console.log(person.greet());
}

const calcTip = bill => bill >= 50 && bill <= 300 ? bill * 0.15 : bill * 0.2;

function addBillToTips() {
  const bills = [125,555,44];
  const tips = [
    calcTip(bills[0]),
    calcTip(bills[1]),
    calcTip(bills[2])
  ];
  const totals = [
    bills[0] + tips[0],
    bills[1] + tips[1],
    bills[2] + tips[2]
  ];
  console.log(bills, tips, totals);
}

// ----------------------------

/* INIT */
function init () {
  characterFunction();
  chestFunction();
  myself();
  addBillToTips();
};

$(document).ready(init);