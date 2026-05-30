let num = [-2, 3, -1, 4]
function powNumbers(){
  return num
  .filter(item => item > 0)
  .map(item => item ** 2)
}
console.log(powNumbers());

let words = "react vue javascript css"
function wordsRes(){
  return words
  .split(" ")
  .filter(item => item.length < 5)
}
console.log(wordsRes());

let text = "frontend developer"
function capitalizeText(){
  return text
  .split(" ")
  .map(item => item [0].toUpperCase() + item.slice(1))
  .join(" ")
}
console.log(capitalizeText());

let web ="javascript"
function reverseText(){
  return web
  .split("")
  .reverse()
  .join("")
}
console.log(reverseText());

let raqamlar = [10, 20, 30]
function numNumbers(){
  return raqamlar 
  .map(item => item / 2)
}
console.log(numNumbers());