import * as readline from "readline";
import { Piece } from "./types";

class Chess {
  board: (Piece | null)[][] = [];

  constructor() {
    this.resetBoard();
  }

  resetBoard() {
    this.board = Array(8)
      .fill(null)
      .map(() => Array(8).fill(null));

    const backRank: Piece["type"][] = [
      "rook",
      "knight",
      "bishop",
      "queen",
      "king",
      "bishop",
      "knight",
      "rook",
    ];

    // white pieces
    this.board[7] = backRank.map((t) => ({ color: "white", type: t }));
    this.board[6] = Array(8).fill({ color: "white", type: "pawn" });

    // black pieces
    this.board[0] = backRank.map((t) => ({ color: "black", type: t }));
    this.board[1] = Array(8).fill({ color: "black", type: "pawn" });
  }

  printBoard() {
    console.log("   a b c d e f g h");
    for (let row = 0; row < 8; row++) {
      let line = `${8 - row} `;
      for (let col = 0; col < 8; col++) {
        const piece = this.board[row][col];
        if (!piece) line += " .";
        else {
          const symbol = piece.type;
          line +=
            piece.color === "white" ? " " + symbol : " " + symbol.toLowerCase();
        }
      }
      console.log(line + " " + (8 - row));
    }
    console.log("   a b c d e f g h");
  }

  isValidMove(from: [number, number], to: [number, number]): boolean {
    const [fx, fy] = from;
    const [tx, ty] = to;
    const piece = this.board[fx][fy];
    if (!piece) return false;

    const dx = tx - fx;
    const dy = ty - fy;

    switch (piece.type) {
      case "pawn": {
        const dir = piece.color === "white" ? -1 : 1;
        // langkah 1
        if (dy === 0 && dx === dir && !this.board[tx][ty]) return true;
        // langkah awal 2
        if (
          dy === 0 &&
          dx === 2 * dir &&
          ((piece.color === "white" && fx === 6) ||
            (piece.color === "black" && fx === 1)) &&
          !this.board[fx + dir][fy] &&
          !this.board[tx][ty]
        )
          return true;
        // makan serong
        if (Math.abs(dy) === 1 && dx === dir && this.board[tx][ty]) return true;
        return false;
      }
      case "rook": {
        if (dx === 0 || dy === 0) return this.isPathClear(from, to);
        return false;
      }
      case "knight": {
        return (
          (Math.abs(dx) === 2 && Math.abs(dy) === 1) ||
          (Math.abs(dx) === 1 && Math.abs(dy) === 2)
        );
      }
      case "bishop": {
        if (Math.abs(dx) === Math.abs(dy)) return this.isPathClear(from, to);
        return false;
      }
      case "queen": {
        if (dx === 0 || dy === 0 || Math.abs(dx) === Math.abs(dy))
          return this.isPathClear(from, to);
        return false;
      }
      case "king": {
        return Math.abs(dx) <= 1 && Math.abs(dy) <= 1;
      }
    }
  }

  isPathClear(from: [number, number], to: [number, number]): boolean {
    const [fx, fy] = from;
    const [tx, ty] = to;
    const dx = Math.sign(tx - fx);
    const dy = Math.sign(ty - fy);
    let x = fx + dx;
    let y = fy + dy;
    while (x !== tx || y !== ty) {
      if (this.board[x][y]) return false;
      x += dx;
      y += dy;
    }
    return true;
  }

  move(input: string): boolean {
    const [from, to] = input.split(" ");
    if (!from || !to) return false;

    const fy = from.charCodeAt(0) - 97;
    const fx = 8 - parseInt(from[1]);
    const ty = to.charCodeAt(0) - 97;
    const tx = 8 - parseInt(to[1]);

    if (fx < 0 || fy < 0 || tx < 0 || ty < 0) return false;

    const piece = this.board[fx][fy];
    if (!piece) return false;

    if (!this.isValidMove([fx, fy], [tx, ty])) return false;

    const target = this.board[tx][ty];
    if (target && target.color === piece.color) return false;

    // execute move
    this.board[tx][ty] = piece;
    this.board[fx][fy] = null;
    return true;
  }
}

// MAIN
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const game = new Chess();
let turn: "white" | "black" = "white";

function askMove() {
  game.printBoard();
  rl.question(`${turn} move (contoh: e2 e4): `, (answer) => {
    const ok = game.move(answer);
    if (ok) {
      turn = turn === "white" ? "black" : "white";
    } else {
      console.log("❌ Langkah tidak valid");
    }
    askMove();
  });
}

askMove();
