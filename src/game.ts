import { Board } from "./board";
import { King, Piece } from "./pieces";
import { Color, Move, Position } from "./types";

export class Game {
  private board: Board;
  private currentTurn: Color;
  private moveHistory: Move[];
  private capturedPieces: { white: Piece[]; black: Piece[] };
  private gameStatus: "playing" | "checkmate" | "stalemate" | "draw";

  constructor() {
    this.board = new Board();
    this.currentTurn = "white";
    this.moveHistory = [];
    this.capturedPieces = { white: [], black: [] };
    this.gameStatus = "playing";
  }

  getCurrentTurn(): Color {
    return this.currentTurn;
  }

  getBoard(): Board {
    return this.board;
  }

  parsePosition(notation: string): Position {
    if (notation.length !== 2) {
      throw new Error('Invalid notation format. Use format like "e4"');
    }

    const file = notation[0].toLowerCase();
    const rank = notation[1];

    if (file < "a" || file > "h") {
      throw new Error("File must be between a-h");
    }

    const rankNum = parseInt(rank);
    if (isNaN(rankNum) || rankNum < 1 || rankNum > 8) {
      throw new Error("Rank must be between 1-8");
    }

    const col = file.charCodeAt(0) - "a".charCodeAt(0);
    const row = 8 - rankNum;

    return [row, col];
  }

  private findKing(color: Color): Position | null {
    for (let row = 0; row < 8; row++) {
      for (let col = 0; col < 8; col++) {
        const piece = this.board.getPieceAt([row, col]);
        if (piece instanceof King && piece.color === color) {
          return [row, col];
        }
      }
    }
    return null;
  }

  private isInCheck(color: Color): boolean {
    const kingPos = this.findKing(color);
    if (!kingPos) return false;

    const oppositeColor: Color = color === "white" ? "black" : "white";

    // Check if any opposite piece can attack the king
    for (let row = 0; row < 8; row++) {
      for (let col = 0; col < 8; col++) {
        const piece = this.board.getPieceAt([row, col]);
        if (piece && piece.color === oppositeColor) {
          if (piece.isValidMove([row, col], kingPos, this.board)) {
            return true;
          }
        }
      }
    }

    return false;
  }

  private wouldBeInCheck(from: Position, to: Position, color: Color): boolean {
    // Create board copy and simulate move
    const boardCopy = this.board.copy();
    const piece = boardCopy.getPieceAt(from);
    if (!piece) return false;

    boardCopy.movePiece(from, to);

    // Find king position in the copied board
    let kingPos: Position | null = null;
    for (let row = 0; row < 8; row++) {
      for (let col = 0; col < 8; col++) {
        const p = boardCopy.getPieceAt([row, col]);
        if (p instanceof King && p.color === color) {
          kingPos = [row, col];
          break;
        }
      }
      if (kingPos) break;
    }

    if (!kingPos) return false;

    // Check if any opposite piece can attack the king in the copied board
    const oppositeColor: Color = color === "white" ? "black" : "white";
    for (let row = 0; row < 8; row++) {
      for (let col = 0; col < 8; col++) {
        const p = boardCopy.getPieceAt([row, col]);
        if (p && p.color === oppositeColor) {
          if (p.isValidMove([row, col], kingPos, boardCopy)) {
            return true;
          }
        }
      }
    }

    return false;
  }

  makeMove(fromNotation: string, toNotation: string): boolean {
    try {
      const from = this.parsePosition(fromNotation);
      const to = this.parsePosition(toNotation);

      const piece = this.board.getPieceAt(from);

      // Validation checks
      if (!piece) {
        throw new Error("No piece at starting position");
      }

      if (piece.color !== this.currentTurn) {
        throw new Error(`It's ${this.currentTurn}'s turn`);
      }

      if (!piece.isValidMove(from, to, this.board)) {
        throw new Error("Invalid move for this piece");
      }

      // Check if move would put own king in check
      if (this.wouldBeInCheck(from, to, this.currentTurn)) {
        throw new Error("Move would put your king in check");
      }

      // Execute move
      const capturedPiece = this.board.movePiece(from, to);

      // Track captured pieces
      if (capturedPiece) {
        this.capturedPieces[capturedPiece.color].push(capturedPiece);
      }

      // Add to move history
      this.moveHistory.push({ from, to });

      // Switch turns
      this.currentTurn = this.currentTurn === "white" ? "black" : "white";

      // Check game status
      this.updateGameStatus();

      return true;
    } catch (error) {
      console.error("❌", (error as Error).message);
      return false;
    }
  }

  private updateGameStatus(): void {
    const inCheck = this.isInCheck(this.currentTurn);
    const hasValidMoves = this.hasValidMoves(this.currentTurn);

    if (!hasValidMoves) {
      this.gameStatus = inCheck ? "checkmate" : "stalemate";
    } else {
      this.gameStatus = "playing";
    }

    if (inCheck) {
      console.log(`⚠️  ${this.currentTurn} is in check!`);
    }
  }

  private hasValidMoves(color: Color): boolean {
    for (let sr = 0; sr < 8; sr++) {
      for (let sc = 0; sc < 8; sc++) {
        const piece = this.board.getPieceAt([sr, sc]);
        if (piece && piece.color === color) {
          for (let er = 0; er < 8; er++) {
            for (let ec = 0; ec < 8; ec++) {
              // Skip same position
              if (sr === er && sc === ec) continue;

              if (piece.isValidMove([sr, sc], [er, ec], this.board)) {
                if (!this.wouldBeInCheck([sr, sc], [er, ec], color)) {
                  return true;
                }
              }
            }
          }
        }
      }
    }
    return false;
  }

  getGameStatus(): string {
    switch (this.gameStatus) {
      case "checkmate":
        const winner = this.currentTurn === "white" ? "black" : "white";
        return `Checkmate! ${winner} wins!`;
      case "stalemate":
        return "Stalemate! Game is a draw.";
      case "draw":
        return "Game ended in a draw.";
      default:
        return `${this.currentTurn}'s turn`;
    }
  }

  isGameOver(): boolean {
    return this.gameStatus !== "playing";
  }

  printGameInfo(): void {
    console.log(`\n📊 Game Status: ${this.getGameStatus()}`);
    console.log(`🔄 Move #${this.moveHistory.length + 1}`);

    if (
      this.capturedPieces.white.length > 0 ||
      this.capturedPieces.black.length > 0
    ) {
      console.log("\n💀 Captured pieces:");
      if (this.capturedPieces.white.length > 0) {
        console.log(
          `White: ${this.capturedPieces.white.map((p) => p.symbol).join(" ")}`
        );
      }
      if (this.capturedPieces.black.length > 0) {
        console.log(
          `Black: ${this.capturedPieces.black.map((p) => p.symbol).join(" ")}`
        );
      }
    }
  }
}
