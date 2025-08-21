//your JS code here. If required.
  const board = document.getElementById("board");
    const colors = ["#FF5733", "#33FF57", "#3357FF", "#FFD700", "#FF69B4", "#6F4E37", "#40E0D0", "#8A2BE2"];

    // Create 100 squares
    for (let i = 0; i < 800; i++) {
      const square = document.createElement("div");
      square.classList.add("square");

      // On hover - random color
      square.addEventListener("mouseenter", () => {
        const color = colors[Math.floor(Math.random() * colors.length)];
        square.style.backgroundColor = color;
      });

      // On mouse leave - reset back
      square.addEventListener("mouseleave", () => {
        square.style.backgroundColor = "#E6E6FA";
      });

      board.appendChild(square);
    }