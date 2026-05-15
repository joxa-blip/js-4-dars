function startFlow() {

  let answer = prompt(
    "JavaScript ning rasmiy nomi nima?"
  );

  if (answer === "ECMAScript") {
    alert(" To'g'ri!");
  } else {
    alert('Bilmayapsizmi? "ECMAScript"!');
  }

}

startFlow();