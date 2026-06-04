function confirmEnding(string, target) {
  let ending = string.slice(string.length - target.length);

  return ending === target;
}