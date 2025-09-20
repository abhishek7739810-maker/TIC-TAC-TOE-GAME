 const board = document.getElementById('board');
    const message = document.getElementById('message');
    const resetBtn = document.getElementById('reset');
    const newGameBtn = document.getElementById('newGame');
    let currentPlayer = 'X';
    let cells = [];
    let gameActive = true;

    // Winning patterns
    const winPatterns = [
      [0,1,2], [3,4,5], [6,7,8], // rows
      [0,3,6], [1,4,7], [2,5,8], // cols
      [0,4,8], [2,4,6]           // diagonals
    ];

    // Create grid cells
    function createBoard() {
      board.innerHTML = '';
      cells = [];
      for (let i = 0; i < 9; i++) {
        const cell = document.createElement('button');
        cell.className = 'cell';
        cell.addEventListener('click', () => handleMove(i));
        cells.push(cell);
        board.appendChild(cell);
      }
    }

    function handleMove(i) {
      if (!gameActive || cells[i].textContent) return;
      cells[i].textContent = currentPlayer;
      if (checkWinner(currentPlayer)) {
        gameActive = false;
        message.textContent = `Congratulations! Winner is ${currentPlayer}`;
        message.classList.remove('hidden');
        newGameBtn.classList.remove('hidden');
      } else if (cells.every(cell => cell.textContent)) {
        message.textContent = 'Match Drawn!';
        message.classList.remove('hidden');
        newGameBtn.classList.remove('hidden');
        gameActive = false;
      } else {
        currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
      }
    }

    function checkWinner(player) {
      return winPatterns.some(pattern => 
        pattern.every(idx => cells[idx].textContent === player)
      );
    }

    function resetGame() {
      gameActive = true;
      currentPlayer = 'X';
      message.classList.add('hidden');
      newGameBtn.classList.add('hidden');
      createBoard();
    }
    
    resetBtn.addEventListener('click', resetGame);
    newGameBtn.addEventListener('click', resetGame);

    // Initialize board
    createBoard();