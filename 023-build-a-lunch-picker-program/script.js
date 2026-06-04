let lunches = [];

function addLunchToEnd(array, item) {
  array.push(item);
  console.log(item + " added to the end of the lunch menu.");
  return array;
}

function addLunchToStart(array, item) {
  array.unshift(item);
  console.log(item + " added to the start of the lunch menu.");
  return array;
}

function removeLastLunch(array) {
  if (array.length === 0) {
    console.log("No lunches to remove.");
    return array;
  }
  let removed = array.pop();
  console.log(removed + " removed from the end of the lunch menu.");
  return array;
}

function removeFirstLunch(array) {
  if (array.length === 0) {
    console.log("No lunches to remove.");
    return array;
  }
  let removed = array.shift();
  console.log(removed + " removed from the start of the lunch menu.");
  return array;
}

function getRandomLunch(array) {
  if (array.length === 0) {
    console.log("No lunches available.");
    return;
  }
  let index = Math.floor(Math.random() * array.length);
  console.log("Randomly selected lunch: " + array[index]);
}

function showLunchMenu(array) {
  if (array.length === 0) {
    console.log("The menu is empty.");
    return;
  }
  console.log("Menu items: " + array.join(", "));
}
