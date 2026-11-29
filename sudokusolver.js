/**
 * @param {character[][]} board
 * @return {void} Do not return anything, modify board in-place instead.
 */
 
 var board = [["5","3",".",".","7",".",".",".","."],["6",".",".","1","9","5",".",".","."],[".","9","8",".",".",".",".","6","."],["8",".",".",".","6",".",".",".","3"],["4",".",".","8",".","3",".",".","1"],["7",".",".",".","2",".",".",".","6"],[".","6",".",".",".",".","2","8","."],[".",".",".","4","1","9",".",".","5"],[".",".",".",".","8",".",".","7","9"]]
 
var renderMatrix = function(board, tableId){
    const table = document.getElementById(tableId);

        board.forEach((rowData, rowIndex) => {
            const tr = document.createElement("tr");
            rowData.forEach((value, colIndex) => {
                const td = document.createElement("td");
                td.textContent = value;
                tr.appendChild(td);

                if(colIndex== 0){
                    td.style.borderLeft = '3px solid black';
                }
                if(rowIndex== 0){
                    td.style.borderTop = '3px solid black';
                }
                if((colIndex + 1)%3 == 0){
                    td.style.borderRight = '3px solid black';
                }
                if((rowIndex + 1)%3 == 0){
                    td.style.borderBottom = '3px solid black';
                }
            });
            table.appendChild(tr);
        });
}

renderMatrix(board, 'inputBoard');


function isValid(row, col, board, num){
    //row-wise & col-wise check
    for(let i = 0; i < 9;i++){
        if(board[row][i] == num || board[row][i] == num.toString()) {
            return false;
        }
        if(board[i][col] == num || board[i][col] == num.toString()){
            return false;
        }        
    }
    

    txtrs = Math.floor(row / 3) * 3
    txtcs = Math.floor(col / 3) * 3

    for(let gr = txtrs;gr < txtrs + 3;gr++){
        for(let gc = txtcs;gc < txtcs + 3;gc++){
            if(board[gr][gc] == num || board[gr][gc] == num.toString()){
                return false;
            } 
        }   
    }
    return true;
}
iteration = 1;
function solveSudoku(board) {
    for(let rowCursor = 0;rowCursor < 9; rowCursor++){
        for(let colCursor = 0;colCursor < 9; colCursor++){
            console.log(JSON.stringify(board))
            if(board[rowCursor][colCursor] != '.'){
                continue;
            }
            for(let num=1;num<=9;num++){
                if(isValid(rowCursor, colCursor, board, num.toString())){
                    board[rowCursor][colCursor] = num.toString();
                    
                    iteration++;
                    console.log('Iteration: ' + iteration);
                    if(solveSudoku(board)) return true;
                    board[rowCursor][colCursor] = '.';
                }
            }
            
            return false;
        }
    }
    console.log("Final Board:", board);

    renderMatrix(board, 'outputBoard');
    return true;
    
};



solveSudoku(board);
console.log(board)