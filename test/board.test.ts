import { Board } from "../src/board";
import { King, Pawn, Rook, Bishop, Knight, Queen } from "../src/pieces";

describe("Board", () => {
  let board: Board;

  beforeEach(() => {
    board = new Board();
  });

  describe("Board Initialization", () => {
    test("should initialize with correct piece positions", () => {
      // Test white pieces back row
      expect(board.getPieceAt([7, 0])).toBeInstanceOf(Rook);
      expect(board.getPieceAt([7, 0])?.color).toBe("white");
      expect(board.getPieceAt([7, 1])).toBeInstanceOf(Knight);
      expect(board.getPieceAt([7, 2])).toBeInstanceOf(Bishop);
      expect(board.getPieceAt([7, 3])).toBeInstanceOf(Queen);
      expect(board.getPieceAt([7, 4])).toBeInstanceOf(King);
      expect(board.getPieceAt([7, 5])).toBeInstanceOf(Bishop);
      expect(board.getPieceAt([7, 6])).toBeInstanceOf(Knight);
      expect(board.getPieceAt([7, 7])).toBeInstanceOf(Rook);

      // Test white pawns
      for (let i = 0; i < 8; i++) {
        expect(board.getPieceAt([6, i])).toBeInstanceOf(Pawn);
        expect(board.getPieceAt([6, i])?.color).toBe("white");
      }

      // Test black pieces back row
      expect(board.getPieceAt([0, 0])).toBeInstanceOf(Rook);
      expect(board.getPieceAt([0, 0])?.color).toBe("black");
      expect(board.getPieceAt([0, 1])).toBeInstanceOf(Knight);
      expect(board.getPieceAt([0, 2])).toBeInstanceOf(Bishop);
      expect(board.getPieceAt([0, 3])).toBeInstanceOf(Queen);
      expect(board.getPieceAt([0, 4])).toBeInstanceOf(King);
      expect(board.getPieceAt([0, 5])).toBeInstanceOf(Bishop);
      expect(board.getPieceAt([0, 6])).toBeInstanceOf(Knight);
      expect(board.getPieceAt([0, 7])).toBeInstanceOf(Rook);

      // Test black pawns
      for (let i = 0; i < 8; i++) {
        expect(board.getPieceAt([1, i])).toBeInstanceOf(Pawn);
        expect(board.getPieceAt([1, i])?.color).toBe("black");
      }

      // Test empty squares in the middle
      for (let row = 2; row < 6; row++) {
        for (let col = 0; col < 8; col++) {
          expect(board.getPieceAt([row, col])).toBeNull();
        }
      }
    });

    test("should have all required pieces for each color", () => {
      const whitePieces = [];
      const blackPieces = [];

      // Collect all pieces
      for (let row = 0; row < 8; row++) {
        for (let col = 0; col < 8; col++) {
          const piece = board.getPieceAt([row, col]);
          if (piece) {
            if (piece.color === "white") {
              whitePieces.push(piece);
            } else {
              blackPieces.push(piece);
            }
          }
        }
      }

      expect(whitePieces).toHaveLength(16);
      expect(blackPieces).toHaveLength(16);

      // Count piece types for white
      const whitePieceTypes = whitePieces.reduce((acc, piece) => {
        acc[piece.type] = (acc[piece.type] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);

      expect(whitePieceTypes.pawn).toBe(8);
      expect(whitePieceTypes.rook).toBe(2);
      expect(whitePieceTypes.knight).toBe(2);
      expect(whitePieceTypes.bishop).toBe(2);
      expect(whitePieceTypes.queen).toBe(1);
      expect(whitePieceTypes.king).toBe(1);
    });
  });

  describe("getPieceAt Method", () => {
    test("should return correct pieces at valid positions", () => {
      expect(board.getPieceAt([0, 0])).toBeInstanceOf(Rook);
      expect(board.getPieceAt([6, 4])).toBeInstanceOf(Pawn);
      expect(board.getPieceAt([4, 4])).toBeNull();
    });

    test("should return null for out of bounds positions", () => {
      expect(board.getPieceAt([-1, 4])).toBeNull();
      expect(board.getPieceAt([8, 4])).toBeNull();
      expect(board.getPieceAt([4, -1])).toBeNull();
      expect(board.getPieceAt([4, 8])).toBeNull();
      expect(board.getPieceAt([10, 10])).toBeNull();
      expect(board.getPieceAt([-5, -5])).toBeNull();
    });
  });

  describe("setPieceAt Method", () => {
    test("should set piece at valid position", () => {
      const newPawn = new Pawn("white");
      board.setPieceAt([4, 4], newPawn);

      expect(board.getPieceAt([4, 4])).toBe(newPawn);
    });

    test("should replace existing piece when setting", () => {
      const originalPiece = board.getPieceAt([6, 4]);
      const newPiece = new Queen("black");

      board.setPieceAt([6, 4], newPiece);

      expect(board.getPieceAt([6, 4])).toBe(newPiece);
      expect(board.getPieceAt([6, 4])).not.toBe(originalPiece);
    });

    test("should set null to remove piece", () => {
      expect(board.getPieceAt([6, 4])).not.toBeNull();

      board.setPieceAt([6, 4], null);

      expect(board.getPieceAt([6, 4])).toBeNull();
    });

    test("should not set piece at out of bounds positions", () => {
      const newPawn = new Pawn("white");

      // These should not crash and should be ignored
      board.setPieceAt([-1, 4], newPawn);
      board.setPieceAt([8, 4], newPawn);
      board.setPieceAt([4, -1], newPawn);
      board.setPieceAt([4, 8], newPawn);

      // Verify no changes occurred
      expect(board.getPieceAt([0, 4])).toBeInstanceOf(King); // Should still be original king
      expect(board.getPieceAt([7, 4])).toBeInstanceOf(King); // Should still be original king
    });
  });

  describe("isPathClear Method", () => {
    beforeEach(() => {
      // Clear some middle squares for testing
      for (let row = 2; row < 6; row++) {
        for (let col = 0; col < 8; col++) {
          board.setPieceAt([row, col], null);
        }
      }
    });

    test("should detect clear horizontal path", () => {
      expect(board.isPathClear([4, 0], [4, 7])).toBe(true);
      expect(board.isPathClear([4, 7], [4, 0])).toBe(true);
      expect(board.isPathClear([4, 2], [4, 5])).toBe(true);
    });

    test("should detect clear vertical path", () => {
      expect(board.isPathClear([2, 4], [5, 4])).toBe(true);
      expect(board.isPathClear([5, 4], [2, 4])).toBe(true);
    });

    test("should detect clear diagonal path", () => {
      expect(board.isPathClear([2, 2], [5, 5])).toBe(true);
      expect(board.isPathClear([5, 5], [2, 2])).toBe(true);
      expect(board.isPathClear([2, 5], [5, 2])).toBe(true);
      expect(board.isPathClear([5, 2], [2, 5])).toBe(true);
    });

    test("should detect blocked horizontal path", () => {
      board.setPieceAt([4, 4], new Pawn("white"));
      expect(board.isPathClear([4, 2], [4, 6])).toBe(false);
    });

    test("should detect blocked vertical path", () => {
      board.setPieceAt([4, 4], new Pawn("white"));
      expect(board.isPathClear([2, 4], [6, 4])).toBe(false);
    });

    test("should detect blocked diagonal path", () => {
      board.setPieceAt([4, 4], new Pawn("white"));
      expect(board.isPathClear([2, 2], [6, 6])).toBe(false);
    });

    test("should handle same position (adjacent squares)", () => {
      // Adjacent squares should always be clear (no path between them)
      expect(board.isPathClear([4, 4], [4, 5])).toBe(true);
      expect(board.isPathClear([4, 4], [5, 4])).toBe(true);
      expect(board.isPathClear([4, 4], [5, 5])).toBe(true);
    });

    test("should handle knight-like moves (non-linear paths)", () => {
      // Knight moves don't follow linear paths, so this tests the algorithm
      expect(board.isPathClear([4, 4], [6, 5])).toBe(true); // Should work as path calculation
    });
  });

  describe("movePiece Method", () => {
    test("should move pieces correctly", () => {
      const piece = board.getPieceAt([6, 4]); // White pawn
      expect(piece).toBeInstanceOf(Pawn);

      const capturedPiece = board.movePiece([6, 4], [4, 4]);

      expect(board.getPieceAt([6, 4])).toBeNull();
      expect(board.getPieceAt([4, 4])).toBe(piece);
      expect(capturedPiece).toBeNull();
    });

    test("should capture pieces correctly", () => {
      // Set up a capture scenario
      board.setPieceAt([3, 3], new Pawn("white"));
      board.setPieceAt([2, 4], new Pawn("black"));

      const capturedPiece = board.movePiece([3, 3], [2, 4]);

      expect(capturedPiece).toBeInstanceOf(Pawn);
      expect(capturedPiece?.color).toBe("black");
      expect(board.getPieceAt([2, 4])?.color).toBe("white");
      expect(board.getPieceAt([3, 3])).toBeNull();
    });

    test("should return null when capturing empty square", () => {
      const capturedPiece = board.movePiece([6, 4], [4, 4]);
      expect(capturedPiece).toBeNull();
    });

    test("should return null when moving from empty square", () => {
      const capturedPiece = board.movePiece([4, 4], [5, 4]);
      expect(capturedPiece).toBeNull();
      expect(board.getPieceAt([4, 4])).toBeNull();
      expect(board.getPieceAt([5, 4])).toBeNull();
    });

    test("should handle moving same piece to same position", () => {
      const originalPiece = board.getPieceAt([6, 4]);
      const capturedPiece = board.movePiece([6, 4], [6, 4]);

      expect(board.getPieceAt([6, 4])).toBe(originalPiece);
      expect(capturedPiece).toBe(originalPiece); // Self-capture
    });
  });

  describe("copy Method", () => {
    test("should create deep copy of board", () => {
      const originalPiece = board.getPieceAt([6, 4]);
      const boardCopy = board.copy();

      // Modify original board
      board.movePiece([6, 4], [4, 4]);

      // Copy should remain unchanged
      expect(boardCopy.getPieceAt([6, 4])).toBeInstanceOf(Pawn);
      expect(boardCopy.getPieceAt([4, 4])).toBeNull();
      expect(boardCopy.getPieceAt([6, 4])?.color).toBe("white");

      // Original board should be modified
      expect(board.getPieceAt([6, 4])).toBeNull();
      expect(board.getPieceAt([4, 4])).toBe(originalPiece);
    });

    test("should create independent copy", () => {
      const boardCopy = board.copy();

      // Modify copy
      boardCopy.setPieceAt([4, 4], new Queen("white"));

      // Original should remain unchanged
      expect(board.getPieceAt([4, 4])).toBeNull();
      expect(boardCopy.getPieceAt([4, 4])).toBeInstanceOf(Queen);
    });

    test("should preserve all piece positions in copy", () => {
      const boardCopy = board.copy();

      // Check all initial positions are preserved
      for (let row = 0; row < 8; row++) {
        for (let col = 0; col < 8; col++) {
          const originalPiece = board.getPieceAt([row, col]);
          const copiedPiece = boardCopy.getPieceAt([row, col]);

          if (originalPiece === null) {
            expect(copiedPiece).toBeNull();
          } else {
            expect(copiedPiece).toBeInstanceOf(originalPiece.constructor);
            expect(copiedPiece?.color).toBe(originalPiece.color);
            expect(copiedPiece?.type).toBe(originalPiece.type);
          }
        }
      }
    });
  });

  describe("printBoard Method", () => {
    test("should not throw when printing board", () => {
      expect(() => board.printBoard()).not.toThrow();
    });

    test("should handle board with moved pieces", () => {
      board.movePiece([6, 4], [4, 4]);
      board.movePiece([1, 4], [3, 4]);

      expect(() => board.printBoard()).not.toThrow();
    });

    test("should handle empty board", () => {
      // Clear all pieces
      for (let row = 0; row < 8; row++) {
        for (let col = 0; col < 8; col++) {
          board.setPieceAt([row, col], null);
        }
      }

      expect(() => board.printBoard()).not.toThrow();
    });
  });

  describe("Edge Cases and Error Handling", () => {
    test("should handle extreme coordinates gracefully", () => {
      expect(board.getPieceAt([999, 999])).toBeNull();
      expect(board.getPieceAt([-999, -999])).toBeNull();
    });

    test("should handle boundary positions correctly", () => {
      // Test all corner positions
      expect(() => board.getPieceAt([0, 0])).not.toThrow();
      expect(() => board.getPieceAt([0, 7])).not.toThrow();
      expect(() => board.getPieceAt([7, 0])).not.toThrow();
      expect(() => board.getPieceAt([7, 7])).not.toThrow();

      // Test boundary + 1 positions
      expect(board.getPieceAt([8, 0])).toBeNull();
      expect(board.getPieceAt([0, 8])).toBeNull();
      expect(board.getPieceAt([-1, 0])).toBeNull();
      expect(board.getPieceAt([0, -1])).toBeNull();
    });

    test("should handle path checking with out of bounds coordinates", () => {
      // This should not crash
      expect(() => board.isPathClear([-1, -1], [1, 1])).not.toThrow();
      expect(() => board.isPathClear([0, 0], [8, 8])).not.toThrow();
    });

    test("should maintain board integrity after operations", () => {
      // Perform various operations
      const originalKing = board.getPieceAt([7, 4]);
      board.movePiece([6, 4], [4, 4]);
      board.setPieceAt([3, 3], new Queen("black"));
      board.movePiece([1, 0], [2, 0]);

      // King should still be in place
      expect(board.getPieceAt([7, 4])).toBe(originalKing);

      // Total piece count should be reasonable (we added one queen)
      let pieceCount = 0;
      for (let row = 0; row < 8; row++) {
        for (let col = 0; col < 8; col++) {
          if (board.getPieceAt([row, col])) {
            pieceCount++;
          }
        }
      }
      expect(pieceCount).toBe(33); // 32 original + 1 queen
    });
  });

  describe("Integration with Piece Interactions", () => {
    test("should work correctly with piece validation", () => {
      const pawn = board.getPieceAt([6, 4]) as Pawn;

      // Test pawn can move forward
      expect(pawn.isValidMove([6, 4], [5, 4], board)).toBe(true);
      expect(pawn.isValidMove([6, 4], [4, 4], board)).toBe(true);

      // Test pawn cannot move backward
      expect(pawn.isValidMove([6, 4], [7, 4], board)).toBe(false);
    });

    test("should handle piece movement with validation", () => {
      const rook = board.getPieceAt([7, 0]) as Rook;

      // Rook cannot move initially (blocked by pawn)
      expect(rook.isValidMove([7, 0], [5, 0], board)).toBe(false);

      // Move pawn out of the way
      board.movePiece([6, 0], [4, 0]);

      // Now rook should be able to move
      expect(rook.isValidMove([7, 0], [5, 0], board)).toBe(true);
    });
  });
});
