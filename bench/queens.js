
class Queen {
  constructor(row, column, next) { this.row = row; this.column = column; this.next = next; }
  hits(row, column) {
    let d = row - this.row;
    return this.column === column || this.column - column === d || column - this.column === d;
  }
}
class Board {
  constructor(size) { this.size = size; this.found = 0; }
  free(queens, row, column) {
    while (queens !== null) { if (queens.hits(row, column)) return false; queens = queens.next; }
    return true;
  }
  place(row, queens) {
    if (row === this.size) { this.found = this.found + 1; return; }
    for (let c = 0; c < this.size; c = c + 1)
      if (this.free(queens, row, c)) this.place(row + 1, new Queen(row, c, queens));
  }
}
let board = new Board(11); board.place(0, null); console.log(board.found);
