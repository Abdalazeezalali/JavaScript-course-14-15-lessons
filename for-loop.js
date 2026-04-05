let text = "";

loop1: for (let i = 0; i < 10; i++) {
    if (i === 3) { continue loop1; }
    text += i + " ";
}

console.log(text)