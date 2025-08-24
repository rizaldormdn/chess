import readline from "readline";
import { Game } from "./game";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const game = new Game();

function showHelp(): void {
  console.log("\n📖 Chess Game Commands:");
  console.log('• Move format: "e2 e4" (from square to square)');
  console.log('• Type "help" for this message');
  console.log('• Type "quit" to exit game');
  console.log('• Type "history" to see move history');
  console.log('• Type "status" for game information');
}

function displayBoard(): void {
  console.clear();
  console.log("           ♛ CHESS GAME ♛");
  game.getBoard().printBoard();
  game.printGameInfo();
}

function askForMove(): void {
  if (game.isGameOver()) {
    console.log('\n🎯 Game Over! Type "quit" to exit or start a new game.');
    rl.question("> ", handleCommand);
    return;
  }

  const prompt = `\n${game
    .getCurrentTurn()
    .toUpperCase()} to move (e.g., "e2 e4" or "help"): `;
  rl.question(prompt, (input) => {
    handleCommand(input.trim().toLowerCase());
  });
}

function handleCommand(input: string): void {
  switch (input) {
    case "help":
      showHelp();
      askForMove();
      break;

    case "quit":
    case "exit":
      console.log("👋 Thanks for playing!");
      rl.close();
      return;

    case "status":
      game.printGameInfo();
      askForMove();
      break;

    default:
      // Try to parse as move
      const parts = input.split(" ");
      if (parts.length === 2) {
        const [from, to] = parts;
        const success = game.makeMove(from, to);
        if (success) {
          displayBoard();
        }
      } else {
        console.log('❌ Invalid command. Type "help" for assistance.');
      }
      askForMove();
  }
}

// Start game
console.log("🎯 Welcome to Chess Game!");
displayBoard();
showHelp();
askForMove();
