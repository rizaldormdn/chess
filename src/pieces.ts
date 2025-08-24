import { BoardInterface, Color, PieceType, Position } from "./types";

export abstract class Piece {
  constructor(
    public readonly color: Color,
    public readonly type: PieceType,
    public readonly symbol: string,
    public readonly value: number
  ) {}

  abstract isValidMove(
    start: Position,
    end: Position,
    board: BoardInterface
  ): boolean;

  protected canMoveTo(board: BoardInterface, position: Position): boolean {
    const [row, col] = position;

    if (row < 0 || row > 7 || col < 0 || col > 7) {
      return false;
    }

    const targetPiece = board.getPieceAt(position);

    if (targetPiece === null) {
      console.log(`✅ Empty square - can move`);
      return true;
    }

    const canCapture = targetPiece.color !== this.color;

    return canCapture;
  }
}

export class Pawn extends Piece {
  constructor(color: Color) {
    super(color, "pawn", color === "white" ? "♙" : "♟", 1);
  }

  isValidMove(
    [sr, sc]: Position,
    [er, ec]: Position,
    board: BoardInterface
  ): boolean {
    if (er < 0 || er > 7 || ec < 0 || ec > 7) return false;
    if (sr === er && sc === ec) return false;

    const direction = this.color === "white" ? -1 : 1;
    const startRow = this.color === "white" ? 6 : 1;
    const rowDiff = er - sr;
    const colDiff = Math.abs(ec - sc);

    // Forward move
    if (sc === ec) {
      // Single move forward
      if (rowDiff === direction && !board.getPieceAt([er, ec])) {
        return true;
      }
      // Double move from start position
      if (
        sr === startRow &&
        rowDiff === 2 * direction &&
        !board.getPieceAt([er, ec]) &&
        !board.getPieceAt([sr + direction, sc])
      ) {
        return true;
      }
    }

    // Capture diagonal (1 square diagonally forward)
    if (colDiff === 1 && rowDiff === direction) {
      const targetPiece = board.getPieceAt([er, ec]);
      return targetPiece !== null && this.canMoveTo(board, [er, ec]);
    }

    return false;
  }
}

export class Rook extends Piece {
  constructor(color: Color) {
    super(color, "rook", color === "white" ? "♖" : "♜", 5);
  }

  isValidMove(start: Position, end: Position, board: BoardInterface): boolean {
    const [sr, sc] = start;
    const [er, ec] = end;

    if (er < 0 || er > 7 || ec < 0 || ec > 7) return false;
    if (sr === er && sc === ec) return false;

    if (sr !== er && sc !== ec) return false;

    return board.isPathClear(start, end) && this.canMoveTo(board, end);
  }
}

export class Knight extends Piece {
  constructor(color: Color) {
    super(color, "knight", color === "white" ? "♘" : "♞", 3);
  }

  isValidMove(start: Position, end: Position, board: BoardInterface): boolean {
    const [sr, sc] = start;
    const [er, ec] = end;

    // Boundary checking
    if (er < 0 || er > 7 || ec < 0 || ec > 7) {
      return false;
    }
    if (sr === er && sc === ec) return false;

    const dr = Math.abs(sr - er);
    const dc = Math.abs(sc - ec);

    // Gerakan L-shape
    const isValidLShape = (dr === 2 && dc === 1) || (dr === 1 && dc === 2);

    if (!isValidLShape) return false;

    return this.canMoveTo(board, end);
  }
}

export class Bishop extends Piece {
  constructor(color: Color) {
    super(color, "bishop", color === "white" ? "♗" : "♝", 3);
  }

  isValidMove(start: Position, end: Position, board: BoardInterface): boolean {
    const [sr, sc] = start;
    const [er, ec] = end;

    if (er < 0 || er > 7 || ec < 0 || ec > 7) return false;
    if (sr === er && sc === ec) return false;

    // Must move diagonally
    if (Math.abs(sr - er) !== Math.abs(sc - ec)) return false;

    return board.isPathClear(start, end) && this.canMoveTo(board, end);
  }
}

export class Queen extends Piece {
  constructor(color: Color) {
    super(color, "queen", color === "white" ? "♕" : "♛", 9);
  }

  isValidMove(start: Position, end: Position, board: BoardInterface): boolean {
    const [sr, sc] = start;
    const [er, ec] = end;

    if (er < 0 || er > 7 || ec < 0 || ec > 7) return false;
    if (sr === er && sc === ec) return false;

    // Combine rook and bishop movement
    const straightMove = sr === er || sc === ec;
    const diagonalMove = Math.abs(sr - er) === Math.abs(sc - ec);

    if (!straightMove && !diagonalMove) return false;

    return board.isPathClear(start, end) && this.canMoveTo(board, end);
  }
}

export class King extends Piece {
  constructor(color: Color) {
    super(color, "king", color === "white" ? "♔" : "♚", 0);
  }

  isValidMove(start: Position, end: Position, board: BoardInterface): boolean {
    const [sr, sc] = start;
    const [er, ec] = end;
    const dr = Math.abs(sr - er);
    const dc = Math.abs(sc - ec);

    if (er < 0 || er > 7 || ec < 0 || ec > 7) return false;
    if (sr === er && sc === ec) return false;

    // One square in any direction
    const validMove = dr <= 1 && dc <= 1 && dr + dc > 0;
    return validMove && this.canMoveTo(board, end);
  }
}
