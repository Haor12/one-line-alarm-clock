const entry = "Listen, I set you, I bought you, I even gave you batteries — so why do you scream at me every morning like I owe you money?";
if (entry.includes("\n")) throw new Error("entry must be one line");
console.log(entry);
