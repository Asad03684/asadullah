const words = ["apple", "banana", "code", "design", "chat", "project", "random", "text", "lorem", "ipsum"];
const sentences = [
  "This is a random sentence for testing.",
  "Coding is fun when you practice often.",
  "Generators help create placeholder content.",
  "JavaScript makes web pages interactive.",
  "CSS is used to style and design web pages."
];
const paragraphs = [
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam.",
  "Curabitur sit amet magna quam. Praesent in libero vel turpis pellentesque egestas sit amet vel nunc.",
  "Vivamus luctus eros aliquet convallis ultricies. Mauris augue massa, ultricies non ligula."
];

document.getElementById("generate").addEventListener("click", () => {
  const amount = parseInt(document.getElementById("amount").value);
  const type = document.getElementById("type").value;
  const output = document.getElementById("output");
  let result = "";

  if (type === "word") {
    for (let i = 0; i < amount; i++) {
      result += words[Math.floor(Math.random() * words.length)] + " ";
    }
  } else if (type === "sentence") {
    for (let i = 0; i < amount; i++) {
      result += sentences[Math.floor(Math.random() * sentences.length)] + " ";
    }
  } else if (type === "paragraph") {
    for (let i = 0; i < amount; i++) {
      result += "<p>" + paragraphs[Math.floor(Math.random() * paragraphs.length)] + "</p>";
    }
  }

  output.innerHTML = result.trim();
});