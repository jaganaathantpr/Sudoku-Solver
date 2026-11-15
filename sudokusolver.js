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

var solveSudoku = function(board) {
     for(brdCursor = 0;brdCursor < 9; brdCursor++){
    	console.log("Board Row [" + brdCursor + "]", board[brdCursor])
        board[brdCursor] = rowWiseCheck(board[brdCursor], brdCursor);
    }

    console.log("Final Board:", board);

    renderMatrix(board, 'outputBoard');
};

var rowWiseCheck = function(row, rowIdx){
    numsPres = [];
    numsValid = [];
	for(rowCursor = 0; rowCursor < 9; rowCursor++){
        console.log("Row [" + rowCursor + "]", row[rowCursor]);
        if(row[rowCursor] != '.')
        {
            numsPres.push(row[rowCursor]);
        }
    }
    console.log("Numbers present in row [" + rowIdx + "]:", numsPres);

    for(num = 1; num <= 9; num++){
        console.log(numsPres)
        if(!numsPres.includes(num.toString()))
        {
            numsValid.push(num.toString());
        }
    }

    console.log("Numbers that can be valid in row [" + rowIdx + "]:", numsValid);

    numValidIndex = 0;
    
    for(rowCursor = 0; rowCursor < 9; rowCursor++){
        console.log("Row [" + rowCursor + "]", row[rowCursor]);
        if(row[rowCursor] == '.')
        {
            if(numValidIndex < numsValid.length){
                row[rowCursor] = numsValid[numValidIndex];
                numValidIndex++;
            }
        }
    }

    return row;



}

solveSudoku(board);