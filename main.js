const typingTarget = document.getElementById("typing-target");

const codeLines = [
  `<span class="token-comment">// Hi, I'm Alireza – welcome to my mini console.</span>`,
  ``,
  `<span class="token-keyword">class</span> <span class="token-class-name">AlirezaDeveloper</span> {`,
  `  <span class="token-keyword">constructor</span>() {`,
  `    <span class="token-keyword">this</span>.<span class="token-property">name</span> <span class="token-operator">=</span> <span class="token-string">"Alireza"</span>;`,
  `    <span class="token-keyword">this</span>.<span class="token-property">skills</span> <span class="token-operator">=</span> [`,
  `      <span class="token-string">"JavaScript"</span>,`,
  `      <span class="token-string">"TypeScript"</span>,`,
  `      <span class="token-string">"React"</span>,`,
  `      <span class="token-string">"Node.js"</span>,`,
  `      <span class="token-string">"Testing & clean architecture"</span>`,
  `    ];`,
  `  }`,
  ``,
  `  <span class="token-method">introduce</span>() {`,
  `    <span class="token-console">console</span>.<span class="token-method">log</span>(<span class="token-string">"Hi, my name is Alireza and this is some of my capabilities."</span>);`,
  `  }`,
  `}`,
  ``,
  `<span class="token-keyword">const</span> <span class="token-property">me</span> <span class="token-operator">=</span> <span class="token-keyword">new</span> <span class="token-class-name">AlirezaDeveloper</span>();`,
  `<span class="token-console">me</span>.<span class="token-method">introduce</span>();`,
];

const TYPING_DELAY = 26;
const NEWLINE_DELAY = 220;

let lineIndex = 0;
let charIndex = 0;

const caret = document.createElement("span");
caret.className = "caret";

function resetCaret() {
  caret.remove();
  typingTarget.appendChild(caret);
}

function typeNextChar() {
  if (lineIndex >= codeLines.length) {
    resetCaret();
    return;
  }

  const currentLine = codeLines[lineIndex];

  if (charIndex === 0) {
    if (lineIndex > 0) {
      typingTarget.innerHTML += "\n";
    }
  }

  if (charIndex < currentLine.length) {
    const currentChar = currentLine[charIndex];
    caret.remove();
    typingTarget.innerHTML += currentChar;
    typingTarget.appendChild(caret);
    charIndex += 1;
    setTimeout(typeNextChar, TYPING_DELAY);
  } else {
    lineIndex += 1;
    charIndex = 0;
    setTimeout(typeNextChar, NEWLINE_DELAY);
  }
}

resetCaret();
setTimeout(typeNextChar, 600);

