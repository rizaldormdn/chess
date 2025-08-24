import { Board } from "../src/board";
import { Piece, Bishop, King, Knight, Pawn, Queen, Rook } from "../src/pieces";

describe("Piece Classes", () => {
  let board: Board;

  beforeEach(() => {
    board = new Board();
  });

  describe("Abstract Piece Class", () => {
    test("canMoveTo should validate board boundaries", () => {
      const pawn = new Pawn("white");

      // Clear the board positions first
      board.setPieceAt([0, 0], null);
      board.setPieceAt([7, 7], null);
      board.setPieceAt([4, 4], null);

      // Valid positions (should be empty now)
      expect(pawn["canMoveTo"](board, [0, 0])).toBe(true);
      expect(pawn["canMoveTo"](board, [7, 7])).toBe(true);
      expect(pawn["canMoveTo"](board, [4, 4])).toBe(true); // Empty square

      // Invalid positions (out of bounds)
      expect(pawn["canMoveTo"](board, [-1, 0])).toBe(false);
      expect(pawn["canMoveTo"](board, [8, 0])).toBe(false);
      expect(pawn["canMoveTo"](board, [0, -1])).toBe(false);
      expect(pawn["canMoveTo"](board, [0, 8])).toBe(false);
    });

    test("canMoveTo should prevent capturing own pieces", () => {
      const whitePawn = new Pawn("white");

      // Cannot move to square with own piece
      expect(whitePawn["canMoveTo"](board, [6, 0])).toBe(false); // White pawn there
      expect(whitePawn["canMoveTo"](board, [7, 0])).toBe(false); // White rook there

      // Can move to square with opponent piece
      expect(whitePawn["canMoveTo"](board, [1, 0])).toBe(true); // Black pawn there
      expect(whitePawn["canMoveTo"](board, [0, 0])).toBe(true); // Black rook there
    });
  });

  describe("Pawn", () => {
    test("should create pawn with correct properties", () => {
      const whitePawn = new Pawn("white");
      const blackPawn = new Pawn("black");

      expect(whitePawn.color).toBe("white");
      expect(whitePawn.type).toBe("pawn");
      expect(whitePawn.symbol).toBe("♙");
      expect(whitePawn.value).toBe(1);

      expect(blackPawn.color).toBe("black");
      expect(blackPawn.symbol).toBe("♟");
    });

    test("should move forward one square", () => {
      const whitePawn = new Pawn("white");
      const blackPawn = new Pawn("black");

      // Clear some squares for testing
      board.setPieceAt([5, 4], null);
      board.setPieceAt([2, 4], null);

      // White pawn moves up (decrease row)
      expect(whitePawn.isValidMove([6, 4], [5, 4], board)).toBe(true);

      // Black pawn moves down (increase row)
      expect(blackPawn.isValidMove([1, 4], [2, 4], board)).toBe(true);
    });

    test("should move forward two squares from starting position", () => {
      const whitePawn = new Pawn("white");
      const blackPawn = new Pawn("black");

      // Clear squares for testing
      board.setPieceAt([4, 4], null);
      board.setPieceAt([3, 4], null);

      // White pawn from starting position
      expect(whitePawn.isValidMove([6, 4], [4, 4], board)).toBe(true);

      // Black pawn from starting position
      expect(blackPawn.isValidMove([1, 4], [3, 4], board)).toBe(true);
    });

    test("should not move two squares if not at starting position", () => {
      const whitePawn = new Pawn("white");

      // Place pawn not at starting position
      board.setPieceAt([5, 4], whitePawn);
      board.setPieceAt([3, 4], null); // Clear target

      expect(whitePawn.isValidMove([5, 4], [3, 4], board)).toBe(false);
    });

    test("should capture diagonally", () => {
      const whitePawn = new Pawn("white");
      const blackPawn = new Pawn("black");

      // Place black pawn for white to capture
      board.setPieceAt([5, 5], blackPawn);

      // White pawn captures diagonally
      expect(whitePawn.isValidMove([6, 4], [5, 5], board)).toBe(true);

      // Cannot capture empty square diagonally
      expect(whitePawn.isValidMove([6, 4], [5, 3], board)).toBe(false);
    });

    test("should not capture own pieces", () => {
      const whitePawn1 = new Pawn("white");
      const whitePawn2 = new Pawn("white");

      board.setPieceAt([5, 5], whitePawn2);

      // Cannot capture own piece
      expect(whitePawn1.isValidMove([6, 4], [5, 5], board)).toBe(false);
    });

    test("should not move backward", () => {
      const whitePawn = new Pawn("white");
      const blackPawn = new Pawn("black");

      expect(whitePawn.isValidMove([5, 4], [6, 4], board)).toBe(false);
      expect(blackPawn.isValidMove([2, 4], [1, 4], board)).toBe(false);
    });

    test("should not jump over pieces", () => {
      const whitePawn = new Pawn("white");

      // Pawn at starting position, but square in front is occupied
      board.setPieceAt([5, 4], new Pawn("black"));

      expect(whitePawn.isValidMove([6, 4], [4, 4], board)).toBe(false);
    });
  });

  describe("Rook", () => {
    let board: Board;

    beforeEach(() => {
      board = new Board();
      // CLEAR BOARD untuk testing
      for (let row = 0; row < 8; row++) {
        for (let col = 0; col < 8; col++) {
          board.setPieceAt([row, col], null);
        }
      }
    });

    test("should move vertically", () => {
      const rook = new Rook("white");
      board.setPieceAt([4, 4], rook);

      // Sekarang path harus clear
      expect(rook.isValidMove([4, 4], [0, 4], board)).toBe(true);
      expect(rook.isValidMove([4, 4], [7, 4], board)).toBe(true);
    });
  });

  describe("Knight", () => {
    let board: Board;

    beforeEach(() => {
      board = new Board();
      // CLEAR BOARD untuk testing knight
      for (let row = 0; row < 8; row++) {
        for (let col = 0; col < 8; col++) {
          board.setPieceAt([row, col], null);
        }
      }
    });

    test("should create knight with correct properties", () => {
      const whiteKnight = new Knight("white");
      const blackKnight = new Knight("black");

      expect(whiteKnight.color).toBe("white");
      expect(whiteKnight.type).toBe("knight");
      expect(whiteKnight.symbol).toBe("♘");
      expect(whiteKnight.value).toBe(3);

      expect(blackKnight.symbol).toBe("♞");
    });

    test("should move in L-shape", () => {
      const knight = new Knight("white");
      board.setPieceAt([4, 4], knight);

      // All valid L-shaped moves from center - sekarang harus return true
      expect(knight.isValidMove([4, 4], [6, 5], board)).toBe(true); // 2 down, 1 right
      expect(knight.isValidMove([4, 4], [6, 3], board)).toBe(true); // 2 down, 1 left
      expect(knight.isValidMove([4, 4], [2, 5], board)).toBe(true); // 2 up, 1 right
      expect(knight.isValidMove([4, 4], [2, 3], board)).toBe(true); // 2 up, 1 left
      expect(knight.isValidMove([4, 4], [5, 6], board)).toBe(true); // 1 down, 2 right
      expect(knight.isValidMove([4, 4], [5, 2], board)).toBe(true); // 1 down, 2 left
      expect(knight.isValidMove([4, 4], [3, 6], board)).toBe(true); // 1 up, 2 right
      expect(knight.isValidMove([4, 4], [3, 2], board)).toBe(true); // 1 up, 2 left
    });

    test("should not move in straight lines", () => {
      const knight = new Knight("white");
      board.setPieceAt([4, 4], knight);

      expect(knight.isValidMove([4, 4], [4, 6], board)).toBe(false); // Horizontal
      expect(knight.isValidMove([4, 4], [6, 4], board)).toBe(false); // Vertical
      expect(knight.isValidMove([4, 4], [6, 6], board)).toBe(false); // Diagonal
    });

    test("should jump over pieces", () => {
      const knight = new Knight("white");
      board.setPieceAt([4, 4], knight);

      // Fill surrounding squares with pieces
      board.setPieceAt([4, 5], new Pawn("black"));
      board.setPieceAt([5, 4], new Pawn("black"));
      board.setPieceAt([5, 5], new Pawn("black"));

      // Knight should still be able to jump
      expect(knight.isValidMove([4, 4], [6, 5], board)).toBe(true);
    });

    test("should capture opponent pieces", () => {
      const whiteKnight = new Knight("white");
      board.setPieceAt([4, 4], whiteKnight);
      board.setPieceAt([6, 5], new Pawn("black"));

      expect(whiteKnight.isValidMove([4, 4], [6, 5], board)).toBe(true);
    });

    test("should not capture own pieces", () => {
      const whiteKnight = new Knight("white");
      board.setPieceAt([4, 4], whiteKnight);
      board.setPieceAt([6, 5], new Pawn("white"));

      expect(whiteKnight.isValidMove([4, 4], [6, 5], board)).toBe(false);
    });
  });

  describe("Bishop", () => {
    let board: Board;

    beforeEach(() => {
      board = new Board();
      // CLEAR BOARD untuk testing
      for (let row = 0; row < 8; row++) {
        for (let col = 0; col < 8; col++) {
          board.setPieceAt([row, col], null);
        }
      }
    });

    test("should create bishop with correct properties", () => {
      const whiteBishop = new Bishop("white");
      const blackBishop = new Bishop("black");

      expect(whiteBishop.color).toBe("white");
      expect(whiteBishop.type).toBe("bishop");
      expect(whiteBishop.symbol).toBe("♗");
      expect(whiteBishop.value).toBe(3);

      expect(blackBishop.symbol).toBe("♝");
    });

    test("should move diagonally", () => {
      const bishop = new Bishop("white");
      board.setPieceAt([4, 4], bishop);

      expect(bishop.isValidMove([4, 4], [6, 6], board)).toBe(true);
      expect(bishop.isValidMove([4, 4], [2, 2], board)).toBe(true);
      expect(bishop.isValidMove([4, 4], [6, 2], board)).toBe(true);
      expect(bishop.isValidMove([4, 4], [2, 6], board)).toBe(true);
    });

    test("should not move in straight lines", () => {
      const bishop = new Bishop("white");
      board.setPieceAt([4, 4], bishop);

      expect(bishop.isValidMove([4, 4], [4, 6], board)).toBe(false); // Horizontal
      expect(bishop.isValidMove([4, 4], [6, 4], board)).toBe(false); // Vertical
    });

    test("should not jump over pieces", () => {
      const bishop = new Bishop("white");
      board.setPieceAt([4, 4], bishop);
      board.setPieceAt([5, 5], new Pawn("black")); // Block diagonal path

      expect(bishop.isValidMove([4, 4], [6, 6], board)).toBe(false);
    });

    test("should capture opponent pieces", () => {
      const whiteBishop = new Bishop("white");
      board.setPieceAt([4, 4], whiteBishop);
      board.setPieceAt([6, 6], new Pawn("black"));

      expect(whiteBishop.isValidMove([4, 4], [6, 6], board)).toBe(true);
    });
  });

  describe("Queen", () => {
    let board: Board;

    beforeEach(() => {
      board = new Board();
      // CLEAR BOARD untuk testing
      for (let row = 0; row < 8; row++) {
        for (let col = 0; col < 8; col++) {
          board.setPieceAt([row, col], null);
        }
      }
    });

    test("should create queen with correct properties", () => {
      const whiteQueen = new Queen("white");
      const blackQueen = new Queen("black");

      expect(whiteQueen.color).toBe("white");
      expect(whiteQueen.type).toBe("queen");
      expect(whiteQueen.symbol).toBe("♕");
      expect(whiteQueen.value).toBe(9);

      expect(blackQueen.symbol).toBe("♛");
    });

    test("should move like rook (horizontally and vertically)", () => {
      const queen = new Queen("white");
      board.setPieceAt([4, 4], queen);

      // Horizontal movement
      expect(queen.isValidMove([4, 4], [4, 7], board)).toBe(true);
      expect(queen.isValidMove([4, 4], [4, 0], board)).toBe(true);

      // Vertical movement
      expect(queen.isValidMove([4, 4], [0, 4], board)).toBe(true);
      expect(queen.isValidMove([4, 4], [7, 4], board)).toBe(true);
    });

    test("should move like bishop (diagonally)", () => {
      const queen = new Queen("white");
      board.setPieceAt([4, 4], queen);

      expect(queen.isValidMove([4, 4], [6, 6], board)).toBe(true);
      expect(queen.isValidMove([4, 4], [2, 2], board)).toBe(true);
      expect(queen.isValidMove([4, 4], [6, 2], board)).toBe(true);
      expect(queen.isValidMove([4, 4], [2, 6], board)).toBe(true);
    });

    test("should not move like knight", () => {
      const queen = new Queen("white");
      board.setPieceAt([4, 4], queen);

      expect(queen.isValidMove([4, 4], [6, 5], board)).toBe(false); // Knight move
      expect(queen.isValidMove([4, 4], [2, 5], board)).toBe(false); // Knight move
    });

    test("should not jump over pieces", () => {
      const queen = new Queen("white");
      board.setPieceAt([4, 4], queen);
      board.setPieceAt([4, 5], new Pawn("black")); // Block horizontal path
      board.setPieceAt([5, 5], new Pawn("black")); // Block diagonal path

      expect(queen.isValidMove([4, 4], [4, 7], board)).toBe(false); // Blocked horizontal
      expect(queen.isValidMove([4, 4], [6, 6], board)).toBe(false); // Blocked diagonal
    });

    test("should capture opponent pieces", () => {
      const whiteQueen = new Queen("white");
      board.setPieceAt([4, 4], whiteQueen);
      board.setPieceAt([4, 7], new Pawn("black")); // Horizontal capture
      board.setPieceAt([6, 6], new Pawn("black")); // Diagonal capture

      expect(whiteQueen.isValidMove([4, 4], [4, 7], board)).toBe(true);
      expect(whiteQueen.isValidMove([4, 4], [6, 6], board)).toBe(true);
    });
  });

  describe("King", () => {
    test("should create king with correct properties", () => {
      const whiteKing = new King("white");
      const blackKing = new King("black");

      expect(whiteKing.color).toBe("white");
      expect(whiteKing.type).toBe("king");
      expect(whiteKing.symbol).toBe("♔");
      expect(whiteKing.value).toBe(0);

      expect(blackKing.symbol).toBe("♚");
    });

    test("should move one square in any direction", () => {
      const king = new King("white");
      board.setPieceAt([4, 4], king);

      // All adjacent squares
      expect(king.isValidMove([4, 4], [3, 3], board)).toBe(true); // Up-left
      expect(king.isValidMove([4, 4], [3, 4], board)).toBe(true); // Up
      expect(king.isValidMove([4, 4], [3, 5], board)).toBe(true); // Up-right
      expect(king.isValidMove([4, 4], [4, 3], board)).toBe(true); // Left
      expect(king.isValidMove([4, 4], [4, 5], board)).toBe(true); // Right
      expect(king.isValidMove([4, 4], [5, 3], board)).toBe(true); // Down-left
      expect(king.isValidMove([4, 4], [5, 4], board)).toBe(true); // Down
      expect(king.isValidMove([4, 4], [5, 5], board)).toBe(true); // Down-right
    });

    test("should not move more than one square", () => {
      const king = new King("white");
      board.setPieceAt([4, 4], king);

      expect(king.isValidMove([4, 4], [6, 4], board)).toBe(false); // 2 squares down
      expect(king.isValidMove([4, 4], [4, 6], board)).toBe(false); // 2 squares right
      expect(king.isValidMove([4, 4], [6, 6], board)).toBe(false); // 2 squares diagonal
      expect(king.isValidMove([4, 4], [2, 2], board)).toBe(false); // 2 squares up-left
    });

    test("should not stay in same position", () => {
      const king = new King("white");
      board.setPieceAt([4, 4], king);

      expect(king.isValidMove([4, 4], [4, 4], board)).toBe(false);
    });

    test("should capture opponent pieces", () => {
      const whiteKing = new King("white");
      board.setPieceAt([4, 4], whiteKing);
      board.setPieceAt([4, 5], new Pawn("black"));

      expect(whiteKing.isValidMove([4, 4], [4, 5], board)).toBe(true);
    });

    test("should not capture own pieces", () => {
      const whiteKing = new King("white");
      board.setPieceAt([4, 4], whiteKing);
      board.setPieceAt([4, 5], new Pawn("white"));

      expect(whiteKing.isValidMove([4, 4], [4, 5], board)).toBe(false);
    });

    test("should handle boundary positions", () => {
      const king = new King("white");

      // King at corner
      board.setPieceAt([0, 0], king);
      expect(king.isValidMove([0, 0], [0, 1], board)).toBe(true);
      expect(king.isValidMove([0, 0], [1, 0], board)).toBe(true);
      expect(king.isValidMove([0, 0], [1, 1], board)).toBe(true);

      // Should not move out of bounds
      expect(king.isValidMove([0, 0], [-1, 0], board)).toBe(false);
      expect(king.isValidMove([0, 0], [0, -1], board)).toBe(false);
    });
  });

  describe("Piece Integration Tests", () => {
    test("pieces should respect board boundaries", () => {
      const pieces = [
        new Pawn("white"),
        new Rook("white"),
        new Knight("white"),
        new Bishop("white"),
        new Queen("white"),
        new King("white"),
      ];

      pieces.forEach((piece) => {
        // Gunakan board kosong
        const emptyBoard = new Board();
        for (let row = 0; row < 8; row++) {
          for (let col = 0; col < 8; col++) {
            emptyBoard.setPieceAt([row, col], null);
          }
        }

        // Test dari posisi yang valid
        emptyBoard.setPieceAt([0, 0], piece);
        expect(piece.isValidMove([0, 0], [-1, 0], emptyBoard)).toBe(false);
        expect(piece.isValidMove([0, 0], [0, -1], emptyBoard)).toBe(false);

        emptyBoard.setPieceAt([7, 7], piece);
        expect(piece.isValidMove([7, 7], [8, 7], emptyBoard)).toBe(false);
        expect(piece.isValidMove([7, 7], [7, 8], emptyBoard)).toBe(false);
      });
    });
  });

  describe("Edge Cases and Error Handling", () => {
    test("should handle extreme coordinates", () => {
      const pawn = new Pawn("white");

      // Very large coordinates
      expect(pawn.isValidMove([0, 0], [999, 999], board)).toBe(false);
      expect(pawn.isValidMove([-999, -999], [0, 0], board)).toBe(false);
    });

    test("should handle same start and end positions", () => {
      const pieces = [
        new Pawn("white"),
        new Rook("white"),
        new Knight("white"),
        new Bishop("white"),
        new Queen("white"),
        new King("white"),
      ];

      pieces.forEach((piece) => {
        expect(piece.isValidMove([4, 4], [4, 4], board)).toBe(false);
      });
    });

    test("should maintain piece immutability during validation", () => {
      const originalPawn = new Pawn("white");
      const originalColor = originalPawn.color;
      const originalType = originalPawn.type;
      const originalSymbol = originalPawn.symbol;
      const originalValue = originalPawn.value;

      // Perform various validations
      originalPawn.isValidMove([6, 4], [5, 4], board);
      originalPawn.isValidMove([6, 4], [4, 4], board);
      originalPawn.isValidMove([6, 4], [7, 4], board);

      // Piece properties should remain unchanged
      expect(originalPawn.color).toBe(originalColor);
      expect(originalPawn.type).toBe(originalType);
      expect(originalPawn.symbol).toBe(originalSymbol);
      expect(originalPawn.value).toBe(originalValue);
    });

    test("should handle board state changes during validation", () => {
      const rook = new Rook("white");
      board.setPieceAt([4, 4], rook);

      // Initially clear path
      expect(rook.isValidMove([4, 4], [4, 7], board)).toBe(true);

      // Add blocking piece
      board.setPieceAt([4, 5], new Pawn("black"));
      expect(rook.isValidMove([4, 4], [4, 7], board)).toBe(false);

      // Remove blocking piece
      board.setPieceAt([4, 5], null);
      expect(rook.isValidMove([4, 4], [4, 7], board)).toBe(true);
    });
  });
});
