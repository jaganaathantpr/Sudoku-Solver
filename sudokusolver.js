/**
 * @param {character[][]} board
 * @return {void} Do not return anything, modify board in-place instead.
 */
 
 var board = [["5","3",".",".","7",".",".",".","."],["6",".",".","1","9","5",".",".","."],[".","9","8",".",".",".",".","6","."],["8",".",".",".","6",".",".",".","3"],["4",".",".","8",".","3",".",".","1"],["7",".",".",".","2",".",".",".","6"],[".","6",".",".",".",".","2","8","."],[".",".",".","4","1","9",".",".","5"],[".",".",".",".","8",".",".","7","9"]]
 
 
var solveSudoku = function(board) {
     for(brdCursor = 0;brdCursor < 9; brdCursor++){
    	console.log(board[brdCursor])
    }
};

var rowWiseCheck = function(row, rowIndex, colIndex){
	for(rowCursor = 0; rowCursor < 9; rowCursor++){
    	
    }
}

solveSudoku(board);