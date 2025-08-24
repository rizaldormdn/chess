export type Color = "white" | "black";

export type PieceType =
  | "pawn"
  | "rook"
  | "knight"
  | "bishop"
  | "queen"
  | "king";

export type Piece = {
  type: "pawn" | "rook" | "knight" | "bishop" | "queen" | "king";
  color: "white" | "black";
};

export type Position = [number, number];

export type Move = { from: Position; to: Position };

export interface BoardInterface {
  getPieceAt(position: Position): any;
  isPathClear(start: Position, end: Position): boolean;
}
