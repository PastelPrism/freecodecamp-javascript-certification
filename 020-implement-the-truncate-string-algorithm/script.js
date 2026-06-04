function truncateString(string, number) {
  if (string.length > number) {
    return string.slice(0,number) + "...";
  }
  return string;
}

let result = truncateString("A-tisket a-tasket A green and yellow basket", 8);
console.log(result);