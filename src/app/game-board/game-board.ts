import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component } from '@angular/core';

@Component({
  selector: 'app-game-board',
  imports: [CommonModule],
  templateUrl: './game-board.html',
  styleUrl: './game-board.css',
})
export class GameBoard {

  constructor(private cdr: ChangeDetectorRef) { }
  p1_score: number = 0;
  p2_score: number = 0;
  draw_score: number = 0;
  board_value: string[][] = [["", "", ""], ["", "", ""], ["", "", ""]];
  active_player: 'Player 01' | 'Player 02' = "Player 01"
  draw_count: number = 0;
  onCardClick(row_index: number, col_index: number) {
    if (this.board_value[row_index][col_index] != '') {
      return
    }
    if (this.active_player == "Player 01") {
      this.board_value[row_index][col_index] = "fa-xmark"
      this.draw_count++;
    }
    else if (this.active_player == "Player 02") {
      this.board_value[row_index][col_index] = "fa-o"
      this.draw_count++;
    }
    this.drawCheck()
    let res = this.winChecker()
    if (res) {
      this.draw_count = 0;
      if (this.active_player == 'Player 01') {
        this.p1_score++;
      } else {
        this.p2_score++;
      }
      this.resetBoard(`the winner is ${this.active_player}`)
    }
    this.toggleActivePlayers()
  }
  drawCheck() {
    if (this.draw_count == 9) {
      this.draw_count = 0;
      this.draw_score++;
      this.resetBoard(`Draw`)
    }
  }

  toggleActivePlayers() {
    this.active_player = this.active_player == 'Player 01' ? 'Player 02' : 'Player 01';
  }

  winChecker(): boolean {
    let b = this.board_value;
    //vertical
    if (b[0][0] == b[0][1] && b[0][1] == b[0][2] && b[0][2] != "") {
      this.addBounds([[0, 0], [0, 1], [0, 2]])
      return true
    }
    if (b[1][0] == b[1][1] && b[1][1] == b[1][2] && b[1][2] != "") {
      this.addBounds([[1, 0], [1, 1], [1, 2]])
      return true
    }
    if (b[2][0] == b[2][1] && b[2][1] == b[2][2] && b[2][2] != "") {
      this.addBounds([[2, 0], [2, 1], [2, 2]])
      return true
    }
    //diagonal
    if (b[0][0] == b[1][1] && b[1][1] == b[2][2] && b[2][2] != "") {
      this.addBounds([[0, 0], [1, 1], [2, 2]])
      return true
    }
    if (b[0][2] == b[1][1] && b[1][1] == b[2][0] && b[2][0] != "") {
      this.addBounds([[0, 2], [1, 1], [2, 0]])
      return true
    }
    //horizontal
    if (b[0][0] == b[1][0] && b[1][0] == b[2][0] && b[2][0] != "") {
      this.addBounds([[0, 0], [1, 0], [2, 0]])
      return true
    }
    if (b[0][1] == b[1][1] && b[1][1] == b[2][1] && b[2][1] != "") {
      this.addBounds([[0, 1], [1, 1], [2, 1]])
      return true
    }
    if (b[0][2] == b[1][2] && b[1][2] == b[2][2] && b[2][2] != "") {
      this.addBounds([[0, 2], [1, 2], [2, 2]])
      return true
    }
    return false;
  }

  addBounds(winline: number[][]) {
    this.board_value[winline[0][0]][winline[0][1]] = this.board_value[winline[0][0]][winline[0][1]] + ' fa-beat';
    this.board_value[winline[1][0]][winline[1][1]] = this.board_value[winline[1][0]][winline[1][1]] + ' fa-beat';
    this.board_value[winline[2][0]][winline[2][1]] = this.board_value[winline[2][0]][winline[2][1]] + ' fa-beat';
  }


  resetBoard(dialog: string) {
    setTimeout(() => {
      alert(dialog)
      this.board_value = [["", "", ""], ["", "", ""], ["", "", ""]];
      this.cdr.detectChanges();
    }, 1000)
  }

  resetGame() {
    let result = confirm("To Reset Does the 2 Player's give consern?");
    if (result) {
      this.p1_score = 0;
      this.p2_score = 0
      this.draw_count = 0;
      this.draw_score = 0;
      this.resetBoard("the Game is ReSet");
    }
  }

}
