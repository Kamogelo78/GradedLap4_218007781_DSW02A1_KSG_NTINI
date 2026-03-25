const expected = document.getElementById("expected");
const actual = document.getElementById("actual");
const compareBtn = document.getElementById("compare-btn");
const clearBtn = document.getElementById("clear-btn");
const resultArea = document.getElementById("result");
function clearResults() {
  resultArea.innerHTML = "";
  resultArea.className = "";
}
function compareTexts() {
  clearResults();
  const expectedLines = expected.value.trim().split("\n");
  const actualLines = actual.value.trim().split("\n");
  if (expected.value.trim() === "" || actual.value.trim() === "") {
    const li = document.createElement("li");
    li.textContent = "Please enter text in both areas before comparing.";
    resultArea.appendChild(li);
    resultArea.className = "change";
    return;
  }
  let differencesFound = false;
  const minLength = Math.min(expectedLines.length, actualLines.length);
  for (let i = 0; i < minLength; i++) {
    if (expectedLines[i] !== actualLines[i]) {
      differencesFound = true;
      const li = document.createElement("li");
      li.textContent = `Line ${i + 1}:\n< ${expectedLines[i]}\n> ${actualLines[i]}`;
      resultArea.appendChild(li);
    }
  }
  if (expectedLines.length !== actualLines.length) {
    differencesFound = true;
    const li = document.createElement("li");
    li.textContent = `Lengths differ: < ${expectedLines.length}, > ${actualLines.length}`;
    resultArea.appendChild(li);
  }
  if (differencesFound) {
    resultArea.className = "change";
    const message = document.createElement("li");
    message.textContent = "Texts are different";
    resultArea.insertBefore(message, resultArea.firstChild);
  } else {
    resultArea.className = "nochange";
    const li = document.createElement("li");
    li.textContent = "No differences found";
    resultArea.appendChild(li);
  }
}
function clearAll() {
  expected.value = "";
  actual.value = "";
  clearResults();
}
compareBtn.addEventListener("click", compareTexts);
clearBtn.addEventListener("click", clearAll);