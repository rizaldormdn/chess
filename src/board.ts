import { Bishop, King, Knight, Pawn, Piece, Queen, Rook } from "./pieces";
import { BoardInterface, Position } from "./types";

export class Board implements BoardInterface {
  private grid: (Piece | null)[][];

  constructor() {
    this.grid = Array.from({ length: 8 }, () => Array(8).fill(null));
    this.initializeBoard();
  }

  private initializeBoard(): void {
    // Setup pawns
    for (let col = 0; col < 8; col++) {
      this.grid[1][col] = new Pawn("black");
      this.grid[6][col] = new Pawn("white");
    }

    // Setup back ranks
    const pieceOrder = [
      Rook,
      Knight,
      Bishop,
      Queen,
      King,
      Bishop,
      Knight,
      Rook,
    ];

    pieceOrder.forEach((PieceClass, col) => {
      this.grid[0][col] = new PieceClass("black");
      this.grid[7][col] = new PieceClass("white");
    });
  }

  getPieceAt([row, col]: Position): Piece | null {
    if (row < 0 || row > 7 || col < 0 || col > 7) return null;
    return this.grid[row][col];
  }

  setPieceAt([row, col]: Position, piece: Piece | null): void {
    if (row >= 0 && row <= 7 && col >= 0 && col <= 7) {
      this.grid[row][col] = piece;
    }
  }

  isPathClear([sr, sc]: Position, [er, ec]: Position): boolean {
    if (
      sr < 0 ||
      sr > 7 ||
      sc < 0 ||
      sc > 7 ||
      er < 0 ||
      er > 7 ||
      ec < 0 ||
      ec > 7
    ) {
      return false;
    }
    if (!(sr === er || sc === ec || Math.abs(er - sr) === Math.abs(ec - sc))) {
      return true;
    }

    const rowStep = Math.sign(er - sr);
    const colStep = Math.sign(ec - sc);

    let currentRow = sr + rowStep;
    let currentCol = sc + colStep;

    while (currentRow !== er || currentCol !== ec) {
      const pieceHere = this.getPieceAt([currentRow, currentCol]);

      if (pieceHere) {
        return false;
      }
      currentRow += rowStep;
      currentCol += colStep;
    }

    return true;
  }

  movePiece(from: Position, to: Position): Piece | null {
    if (from[0] === to[0] && from[1] === to[1]) {
      return this.getPieceAt(from);
    }
    const piece = this.getPieceAt(from);
    if (!piece) return null;

    const capturedPiece = this.getPieceAt(to);
    this.setPieceAt(to, piece);
    this.setPieceAt(from, null);

    return capturedPiece;
  }

  // Deep copy for move validation
  copy(): Board {
    const newBoard = Object.create(Board.prototype) as Board;
    newBoard.grid = this.grid.map((row) =>
      row.map((piece) => {
        if (!piece) return null;
        switch (piece.type) {
          case "pawn":
            return new Pawn(piece.color);
          case "rook":
            return new Rook(piece.color);
          case "knight":
            return new Knight(piece.color);
          case "bishop":
            return new Bishop(piece.color);
          case "queen":
            return new Queen(piece.color);
          case "king":
            return new King(piece.color);
          default:
            return null;
        }
      })
    );
    return newBoard;
  }

  printBoard(): void {
    console.log("\n    a   b   c   d   e   f   g   h");
    console.log("  ┌───┬───┬───┬───┬───┬───┬───┬───┐");

    for (let row = 0; row < 8; row++) {
      let line = `${8 - row} │`;

      for (let col = 0; col < 8; col++) {
        const piece = this.grid[row][col];
        const symbol = piece ? ` ${piece.symbol} ` : "   ";
        line += symbol + "│";
      }

      console.log(line + ` ${8 - row}`);

      if (row < 7) {
        console.log("  ├───┼───┼───┼───┼───┼───┼───┼───┤");
      }
    }

    console.log("  └───┴───┴───┴───┴───┴───┴───┴───┘------");
    console.log("    a   b   c   d   e   f   g   h\n");
  }
}
