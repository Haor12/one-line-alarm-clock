const entry = "We had a deal: you wake me up, I don't throw you across the room — so why are we both failing?";
if (entry.includes("\n")) throw new Error("must be one line");
console.log(entry);
