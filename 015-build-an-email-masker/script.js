function maskEmail(email) {
  const [name, domain] = email.split("@");
  const masked = 
    name[0] + "*".repeat(Math.max(0, name.length - 2)) + name[name.length -1];

  return masked + "@" + domain;
}

let email = "apple.pie@example.com";

console.log(maskEmail(email));