# Chess Game (TypeScript)

- Representasi papan 8x8
- Implementasi semua piece: ♙ ♖ ♘ ♗ ♕ ♔
- CLI sederhana berbasis readline
- Reset board ke posisi awal
- Validasi gerakan dasar

---
## Clone Repository
- git clone https://github.com/rizaldormdn/ches.git
- cd chess
## Install dependencies
- npm install
- npm run start

## Run all tests
- npm run test

## Run specific test suites

- npm run test board.test.ts
- npm run test pieces.test.ts
- npm run test game.test.ts
---
## Class Diagram

```mermaid
classDiagram
    class Game {
        -board: Board
        -currentTurn: Color
        -moveHistory: Move[]
        +makeMove(from: string, to: string): boolean
        +getCurrentTurn(): Color
        +getGameStatus(): string
        +printGameInfo(): void
    }

    class Board {
        -grid: (Piece | null)[][]
        +getPieceAt(position: Position): Piece | null
        +setPieceAt(position: Position, piece: Piece | null): void
        +isPathClear(start: Position, end: Position): boolean
        +movePiece(from: Position, to: Position): Piece | null
        +printBoard(): void
    }

    class Piece {
        <<abstract>>
        +color: Color
        +type: PieceType
        +symbol: string
        +isValidMove(start: Position, end: Position, board: Board): boolean
    }

    class Position {
        +row: number
        +col: number
    }

    Piece <|-- Pawn
    Piece <|-- Rook
    Piece <|-- Knight
    Piece <|-- Bishop
    Piece <|-- Queen
    Piece <|-- King

    Game --> Board
    Board --> Piece
    Piece --> Position
```

---

## Sequence Diagram
```mermaid
sequenceDiagram
    participant Player as ♙ Player (Putih)
    participant CLI as CLI Chess
    participant Opponent as ♟ Player (Hitam)

    Player->>CLI: Input "e2 e4"
    CLI->>CLI: Validasi langkah pion
    CLI-->>Player: "Langkah valid"
    CLI-->>Opponent: Update papan terbaru

    Opponent->>CLI: Input "e7 e5"
    CLI->>CLI: Validasi langkah pion
    CLI-->>Opponent: "Langkah valid"
    CLI-->>Player: Update papan terbaru

```
