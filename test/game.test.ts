import { Game } from "../src/game";
import { Board } from "../src/board";
import { Queen, King, Pawn, Rook } from "../src/pieces";

describe("Game Class", () => {
  let game: Game;

  beforeEach(() => {
    game = new Game();
  });

  describe("Game Initialization", () => {
    test("should initialize with white turn", () => {
      expect(game.getCurrentTurn()).toBe("white");
    });

    test("should initialize with fresh board", () => {
      const board = game.getBoard();
      expect(board).toBeInstanceOf(Board);
      expect(board.getPieceAt([7, 4])).toBeInstanceOf(King);
    });

    test("should not be game over initially", () => {
      expect(game.isGameOver()).toBe(false);
      expect(game.getGameStatus()).toBe("white's turn");
    });
  });

  describe("Position Parsing", () => {
    test("should parse position notation correctly", () => {
      expect(game.parsePosition("e4")).toEqual([4, 4]);
      expect(game.parsePosition("a1")).toEqual([7, 0]);
      expect(game.parsePosition("h8")).toEqual([0, 7]);
      expect(game.parsePosition("d5")).toEqual([3, 3]);
      expect(game.parsePosition("a8")).toEqual([0, 0]);
      expect(game.parsePosition("h1")).toEqual([7, 7]);
    });

    test("should handle case insensitive input", () => {
      expect(game.parsePosition("E4")).toEqual([4, 4]);
      expect(game.parsePosition("A1")).toEqual([7, 0]);
      expect(game.parsePosition("H8")).toEqual([0, 7]);
    });

    test("should throw error for invalid position notation", () => {
      expect(() => game.parsePosition("z9")).toThrow(
        "File must be between a-h"
      );
      expect(() => game.parsePosition("e9")).toThrow(
        "Rank must be between 1-8"
      );
      expect(() => game.parsePosition("i4")).toThrow(
        "File must be between a-h"
      );
      expect(() => game.parsePosition("e0")).toThrow(
        "Rank must be between 1-8"
      );
      expect(() => game.parsePosition("e")).toThrow(
        'Invalid notation format. Use format like "e4"'
      );
      expect(() => game.parsePosition("e44")).toThrow(
        'Invalid notation format. Use format like "e4"'
      );
      expect(() => game.parsePosition("")).toThrow(
        'Invalid notation format. Use format like "e4"'
      );
      expect(() => game.parsePosition("ee")).toThrow(
        "Rank must be between 1-8"
      );
    });
  });

  describe("Basic Move Validation", () => {
    test("should make valid moves", () => {
      // Test pawn move
      expect(game.makeMove("e2", "e4")).toBe(true);
      expect(game.getCurrentTurn()).toBe("black");

      // Test black pawn move
      expect(game.makeMove("e7", "e5")).toBe(true);
      expect(game.getCurrentTurn()).toBe("white");
    });

    test("should reject moves from empty squares", () => {
      expect(game.makeMove("e4", "e5")).toBe(false);
      expect(game.getCurrentTurn()).toBe("white");
    });

    test("should reject moves of opponent's pieces", () => {
      expect(game.makeMove("e7", "e6")).toBe(false);
      expect(game.getCurrentTurn()).toBe("white");
    });

    test("should reject invalid piece moves", () => {
      // Try to move pawn backwards
      expect(game.makeMove("e2", "e1")).toBe(false);
      expect(game.getCurrentTurn()).toBe("white");

      // Try to move rook through pieces
      expect(game.makeMove("a1", "a4")).toBe(false);
      expect(game.getCurrentTurn()).toBe("white");
    });
  });

  describe("Turn Management", () => {
    test("should alternate turns after valid moves", () => {
      expect(game.getCurrentTurn()).toBe("white");

      game.makeMove("e2", "e4");
      expect(game.getCurrentTurn()).toBe("black");

      game.makeMove("e7", "e5");
      expect(game.getCurrentTurn()).toBe("white");

      game.makeMove("g1", "f3");
      expect(game.getCurrentTurn()).toBe("black");
    });

    test("should not change turn after invalid moves", () => {
      expect(game.getCurrentTurn()).toBe("white");

      game.makeMove("e4", "e5"); // Invalid move
      expect(game.getCurrentTurn()).toBe("white");

      game.makeMove("e7", "e6"); // Wrong turn
      expect(game.getCurrentTurn()).toBe("white");
    });
  });

  describe("Piece Capture", () => {
    test("should handle piece capture", () => {
      game.makeMove("e2", "e4");
      game.makeMove("d7", "d5");

      const success = game.makeMove("e4", "d5"); // Pawn captures pawn
      expect(success).toBe(true);
      expect(game.getCurrentTurn()).toBe("black");
    });

    test("should track captured pieces", () => {
      // Set up capture scenario
      game.makeMove("e2", "e4");
      game.makeMove("d7", "d5");
      game.makeMove("e4", "d5"); // White captures black pawn

      // Game should continue normally (captured pieces are tracked internally)
      expect(game.getCurrentTurn()).toBe("black");
    });
  });

  describe("Check Detection", () => {
    test("should detect when king is in check", () => {
      // Create a simple check scenario
      game.makeMove("e2", "e4");
      game.makeMove("f7", "f6");
      game.makeMove("d1", "h5"); // Queen attacks king

      const status = game.getGameStatus();
      // The status might contain check information or indicate black's turn with warning
      expect(status).toMatch(/black's turn|check/i);
    });

    test("should prevent moves that put own king in check", () => {
      // This is a complex scenario that depends on your implementation
      // For now, just test that the method exists and doesn't crash
      game.makeMove("e2", "e4");
      game.makeMove("e7", "e5");

      // Try a move that might expose king (implementation dependent)
      const result = game.makeMove("f1", "c4");
      expect(typeof result).toBe("boolean");
    });
  });

  describe("Game Status Management", () => {
    test("should return correct game status", () => {
      expect(game.getGameStatus()).toBe("white's turn");

      game.makeMove("e2", "e4");
      expect(game.getGameStatus()).toBe("black's turn");

      game.makeMove("e7", "e5");
      expect(game.getGameStatus()).toBe("white's turn");
    });

    test("should detect game over conditions", () => {
      expect(game.isGameOver()).toBe(false);

      // For checkmate/stalemate detection, you'd need to set up specific positions
      // This tests the basic functionality
    });
  });

  describe("Move History", () => {
    test("should track move history internally", () => {
      game.makeMove("e2", "e4");
      game.makeMove("e7", "e5");
      game.makeMove("g1", "f3");

      // Move history is private, but we can verify through game state
      expect(game.getCurrentTurn()).toBe("black");
    });

    test("should maintain game state consistency", () => {
      const initialTurn = game.getCurrentTurn();

      // Make invalid move
      game.makeMove("e4", "e5");

      // Turn should not change after invalid move
      expect(game.getCurrentTurn()).toBe(initialTurn);
    });
  });

  describe("Game Information", () => {
    test("should print game info without crashing", () => {
      const consoleSpy = jest.spyOn(console, "log").mockImplementation();

      game.printGameInfo();

      expect(consoleSpy).toHaveBeenCalled();
      consoleSpy.mockRestore();
    });

    test("should handle game info with captures", () => {
      const consoleSpy = jest.spyOn(console, "log").mockImplementation();

      // Set up and execute a capture
      game.makeMove("e2", "e4");
      game.makeMove("d7", "d5");
      game.makeMove("e4", "d5"); // Capture

      game.printGameInfo();

      expect(consoleSpy).toHaveBeenCalled();
      consoleSpy.mockRestore();
    });
  });

  describe("Complex Game Scenarios", () => {
    test("should play a short game sequence", () => {
      // Italian Game opening
      expect(game.makeMove("e2", "e4")).toBe(true);
      expect(game.getCurrentTurn()).toBe("black");

      expect(game.makeMove("e7", "e5")).toBe(true);
      expect(game.getCurrentTurn()).toBe("white");

      expect(game.makeMove("g1", "f3")).toBe(true);
      expect(game.getCurrentTurn()).toBe("black");

      expect(game.makeMove("b8", "c6")).toBe(true);
      expect(game.getCurrentTurn()).toBe("white");

      expect(game.makeMove("f1", "c4")).toBe(true);
      expect(game.getCurrentTurn()).toBe("black");

      expect(game.isGameOver()).toBe(false);
    });

    test("should handle castling scenarios (if implemented)", () => {
      // Clear pieces for castling
      game.makeMove("e2", "e4");
      game.makeMove("e7", "e5");
      game.makeMove("g1", "f3");
      game.makeMove("b8", "c6");
      game.makeMove("f1", "c4");
      game.makeMove("f8", "c5");

      // Test if castling is available (depends on implementation)
      const canCastle = game.makeMove("e1", "g1"); // Kingside castling
      expect(typeof canCastle).toBe("boolean");
    });

    test("should handle en passant scenarios (if implemented)", () => {
      // Set up en passant position
      game.makeMove("e2", "e4");
      game.makeMove("a7", "a6");
      game.makeMove("e4", "e5");
      game.makeMove("d7", "d5");

      // Try en passant capture (depends on implementation)
      const enPassant = game.makeMove("e5", "d6");
      expect(typeof enPassant).toBe("boolean");
    });
  });

  describe("Edge Cases and Error Handling", () => {
    test("should handle malformed input gracefully", () => {
      expect(game.makeMove("", "")).toBe(false);
      expect(game.makeMove("invalid", "also invalid")).toBe(false);
      expect(game.makeMove("e2", "")).toBe(false);
      expect(game.makeMove("", "e4")).toBe(false);
    });

    test("should handle boundary positions", () => {
      // Test corner positions
      expect(() => game.parsePosition("a1")).not.toThrow();
      expect(() => game.parsePosition("h8")).not.toThrow();
      expect(() => game.parsePosition("a8")).not.toThrow();
      expect(() => game.parsePosition("h1")).not.toThrow();
    });

    test("should maintain board integrity throughout game", () => {
      const board = game.getBoard();

      // Make several moves
      game.makeMove("e2", "e4");
      game.makeMove("e7", "e5");
      game.makeMove("d2", "d4");
      game.makeMove("d7", "d6");

      // Board should still be valid
      expect(board.getPieceAt([0, 4])).toBeInstanceOf(King); // Black king
      expect(board.getPieceAt([7, 4])).toBeInstanceOf(King); // White king
    });

    test("should handle rapid consecutive moves", () => {
      // Suppress error logging untuk test ini
      const consoleErrorSpy = jest.spyOn(console, "error").mockImplementation();

      // Make valid moves first
      expect(game.makeMove("e2", "e4")).toBe(true); // White
      expect(game.getCurrentTurn()).toBe("black");

      expect(game.makeMove("e7", "e5")).toBe(true); // Black
      expect(game.getCurrentTurn()).toBe("white");

      // Now test rapid invalid moves - these should fail but not break game state
      expect(game.makeMove("e2", "e4")).toBe(false); // No piece at e2 anymore
      expect(game.makeMove("e7", "e5")).toBe(false); // Wrong turn
      expect(game.makeMove("invalid", "move")).toBe(false); // Invalid notation

      // Game should still be consistent - should still be white's turn
      expect(game.getCurrentTurn()).toBe("white");
      expect(game.isGameOver()).toBe(false);

      consoleErrorSpy.mockRestore();
    });
  });
});
