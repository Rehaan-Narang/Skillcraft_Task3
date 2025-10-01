    window.addEventListener('DOMContentLoaded', () => {
      const cells = Array.from(document.querySelectorAll('.cell'));
      const playerDisplay = document.querySelector('.display-player');
      const restartButton = document.querySelector('#restartButton');
      const announcer = document.querySelector('.announcer');
      const xScoreEl = document.querySelector('#xScore');
      const oScoreEl = document.querySelector('#oScore');
      const tieScoreEl = document.querySelector('#tieScore');

      let board = ['', '', '', '', '', '', '', '', ''];
      let currentPlayer = 'X';
      let isGameActive = true;
      let scores = { X: 0, O: 0, Tie: 0 };

      const PLAYERX_WON = 'PLAYERX_WON';
      const PLAYERO_WON = 'PLAYERO_WON';
      const TIE = 'TIE';

      const winningConditions = [
        [0, 1, 2],[3, 4, 5],[6, 7, 8],
        [0, 3, 6],[1, 4, 7],[2, 5, 8],
        [0, 4, 8],[2, 4, 6]
      ];

      function handleResultValidation() {
        let roundWon = false;
        let winCombo = [];

        for (let condition of winningConditions) {
          const [a, b, c] = condition;
          if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            roundWon = true;
            winCombo = condition;
            break;
          }
        }

        if (roundWon) {
          announce(currentPlayer === 'X' ? PLAYERX_WON : PLAYERO_WON, winCombo);
          isGameActive = false;
          return;
        }

        if (!board.includes('')) {
          announce(TIE);
        }
      }

      const announce = (type, combo=[]) => {
        switch (type) {
          case PLAYERO_WON:
            announcer.innerHTML = '🎉 Player <span class="playerO">O</span> Won!';
            scores.O++;
            oScoreEl.innerText = scores.O;
            break;
          case PLAYERX_WON:
            announcer.innerHTML = '🎉 Player <span class="playerX">X</span> Won!';
            scores.X++;
            xScoreEl.innerText = scores.X;
            break;
          case TIE:
            announcer.innerHTML = '🤝 It\'s a Tie!';
            scores.Tie++;
            tieScoreEl.innerText = scores.Tie;
            break;
        }
        announcer.classList.add('show');
        if (combo.length > 0) highlightWinner(combo);
      };

      const isValidAction = (cell) => cell.innerText === '' && isGameActive;
      const updateBoard = (index) => board[index] = currentPlayer;

      const changePlayer = () => {
        playerDisplay.classList.remove(`player${currentPlayer}`);
        currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
        playerDisplay.innerText = currentPlayer;
        playerDisplay.classList.add(`player${currentPlayer}`);
      };

      const userAction = (cell, index) => {
        if (isValidAction(cell)) {
          cell.innerText = currentPlayer;
          cell.classList.add(`player${currentPlayer}`, "taken", "pop");
          updateBoard(index);
          handleResultValidation();
          if (isGameActive) changePlayer();
        }
      };

      const restartGame = () => {
        board = ['', '', '', '', '', '', '', '', ''];
        isGameActive = true;
        announcer.classList.remove('show');

        if (currentPlayer === 'O') changePlayer();

        cells.forEach(cell => {
          cell.innerText = '';
          cell.classList.remove('playerX', 'playerO', 'taken', 'winner', 'pop');
        });
      };

      const highlightWinner = (combo) => {
        combo.forEach(index => {
          cells[index].classList.add('winner');
        });
      };

      cells.forEach((cell, index) => {
        cell.addEventListener('click', () => userAction(cell, index));
      });

      restartButton.addEventListener('click', restartGame);
    });