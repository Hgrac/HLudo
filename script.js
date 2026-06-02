const gridLayer =
    document.getElementById("gridLayer");

const cells = [];

function getIndex(row, col) {

    return row * 15 + col;

}

for (let i = 0; i < 225; i++) {

    const cell =
        document.createElement("div");

    cell.classList.add("grid-cell");

    gridLayer.appendChild(cell);

    cell.innerText = i;

    cells.push(cell);

}

const homePaths = {

    red: [

        getIndex(0, 7),
        getIndex(1, 7),
        getIndex(2, 7),
        getIndex(3, 7),
        getIndex(4, 7),
        getIndex(5, 7),
        getIndex(6, 7)

    ],

    green: [
        getIndex(7, 0),
        getIndex(7, 1),
        getIndex(7, 2),
        getIndex(7, 3),
        getIndex(7, 4),
        getIndex(7, 5),
        getIndex(7, 6)

    ],

    blue: [

        getIndex(7, 14),
        getIndex(7, 13),
        getIndex(7, 12),
        getIndex(7, 11),
        getIndex(7, 10),
        getIndex(7, 9),
        getIndex(7, 8)

    ],

    yellow: [

        getIndex(14, 7),
        getIndex(13, 7),
        getIndex(12, 7),
        getIndex(11, 7),
        getIndex(10, 7),
        getIndex(9, 7),
        getIndex(8, 7)

    ]

};

const path = [

    // vermelho → direita
    getIndex(6, 0),
    getIndex(6, 1),
    getIndex(6, 2),
    getIndex(6, 3),
    getIndex(6, 4),
    getIndex(6, 5),


    // subir
    getIndex(5, 6),
    getIndex(4, 6),
    getIndex(3, 6),
    getIndex(2, 6),
    getIndex(1, 6),
    getIndex(0, 6),

    // topo
    getIndex(0, 7),

    // descer direita
    getIndex(0, 8),
    getIndex(1, 8),
    getIndex(2, 8),
    getIndex(3, 8),
    getIndex(4, 8),
    getIndex(5, 8),

    // azul
    getIndex(6, 9),
    getIndex(6, 10),
    getIndex(6, 11),
    getIndex(6, 12),
    getIndex(6, 13),
    getIndex(6, 14),

    // direita
    getIndex(7, 14),

    // baixo direita
    getIndex(8, 14),
    getIndex(8, 13),
    getIndex(8, 12),
    getIndex(8, 11),
    getIndex(8, 10),
    getIndex(8, 9),

    // descer
    getIndex(9, 8),
    getIndex(10, 8),
    getIndex(11, 8),
    getIndex(12, 8),
    getIndex(13, 8),
    getIndex(14, 8),

    // baixo
    getIndex(14, 7),

    // subir esquerda
    getIndex(14, 6),
    getIndex(13, 6),
    getIndex(12, 6),
    getIndex(11, 6),
    getIndex(10, 6),
    getIndex(9, 6),

    // amarelo
    getIndex(8, 5),
    getIndex(8, 4),
    getIndex(8, 3),
    getIndex(8, 2),
    getIndex(8, 1),
    getIndex(8, 0),

    // esquerda
    getIndex(7, 0)

];

path.forEach(index => {

    cells[index].style.background =
        "rgba(255,255,255,0.25)";

});

const pieces = [

    // RED
    {
        id: 1,
        color: "red",
        position: -1,
        baseIndex: 0,
        homePosition: -1,
        readyForHome: false,
    },

    {
        id: 2,
        color: "red",
        position: -1,
        baseIndex: 1,
        homePosition: -1,
        readyForHome: false,
    },

    {
        id: 3,
        color: "red",
        position: -1,
        baseIndex: 2,
        homePosition: -1,
        readyForHome: false,
    },

    {
        id: 4,
        color: "red",
        position: -1,
        baseIndex: 3,
        homePosition: -1,
        readyForHome: false,
    },

    // GREEN
    {
        id: 5,
        color: "green",
        position: -1,
        baseIndex: 0,
        homePosition: -1,
        readyForHome: false,
    },

    {
        id: 6,
        color: "green",
        position: -1,
        baseIndex: 1,
        homePosition: -1,
        readyForHome: false,
    },

    {
        id: 7,
        color: "green",
        position: -1,
        baseIndex: 2,
        homePosition: -1,
        readyForHome: false,
    },

    {
        id: 8,
        color: "green",
        position: -1,
        baseIndex: 3,
        homePosition: -1,
        readyForHome: false,
    },

    // BLUE
    {
        id: 9,
        color: "blue",
        position: -1,
        baseIndex: 0,
        homePosition: -1,
        readyForHome: false,
    },

    {
        id: 10,
        color: "blue",
        position: -1,
        baseIndex: 1,
        homePosition: -1,
        readyForHome: false,
    },

    {
        id: 11,
        color: "blue",
        position: -1,
        baseIndex: 2,
        homePosition: -1,
        readyForHome: false,
    },

    {
        id: 12,
        color: "blue",
        position: -1,
        baseIndex: 3,
        homePosition: -1,
        readyForHome: false,
    },

    // YELLOW
    {
        id: 13,
        color: "yellow",
        position: -1,
        baseIndex: 0,
        homePosition: -1,
        readyForHome: false,
    },

    {
        id: 14,
        color: "yellow",
        position: -1,
        baseIndex: 1,
        homePosition: -1,
        readyForHome: false,
    },

    {
        id: 15,
        color: "yellow",
        position: -1,
        baseIndex: 2,
        homePosition: -1,
        readyForHome: false,
    },

    {
        id: 16,
        color: "yellow",
        position: -1,
        baseIndex: 3,
        homePosition: -1,
        readyForHome: false,
    }

];

const basePositions = {

    red: [
        26,
        42,
        40,
        56
    ],

    green: [
        31,
        33,
        17,
        47
    ],

    blue: [
        161,
        175,
        177,
        191
    ],

    yellow: [
        152,
        166,
        168,
        182
    ]

};

const piecesLayer =
    document.getElementById("piecesLayer");

const safeCells = [

    path.indexOf(23),   // red
    path.indexOf(91),   // green
    path.indexOf(133),  // blue
    path.indexOf(201)   // yellow

];



function renderPieces() {

    // REMOVE TODAS AS PEÇAS ANTIGAS
    document
        .querySelectorAll(".piece")
        .forEach(piece => {

            piece.remove();

        });

    // RENDERIZA CADA PEÇA
    pieces.forEach(piece => {

        const pieceElement =
            document.createElement("div");

        // CLASSES
        pieceElement.classList.add(
            "piece",
            `${piece.color}-piece`
        );

        // CLICK DA PEÇA
        pieceElement.onclick = (event) => {

            event.stopPropagation();

            // SEM DADO
            if (diceValue === 0) {
                return;
            }

            // PEÇA NA BASE
            if (piece.position === -1) {

                // NÃO TIROU 6
                if (diceValue !== 6) {

                    // NÃO TEM PEÇA EM JOGO?
                    const hasPieceOutside =
                        pieces.some(
                            p =>
                                p.color === piece.color &&
                                p.position !== -1
                        );

                    // NENHUMA PEÇA PODE JOGAR
                    if (!hasPieceOutside) {

                        diceValue = 0;

                        diceResult.textContent =
                            "🎲";

                    }

                    return;
                }

                // SAIR DA BASE
                piece.position =
                    startIndexes[piece.color];

            }

            // PEÇA EM JOGO
            // PEÇA EM JOGO
            // PEÇA EM JOGO
            else {

                // JÁ ESTÁ NA HOME
                if (piece.homePosition !== -1) {

                    // ÚLTIMA CASA DA HOME
                    const finalHomeIndex =
                        homePaths[piece.color].length - 1;

                    // PRÓXIMA POSIÇÃO
                    const nextHomePosition =
                        piece.homePosition + diceValue;

                    // NÃO PASSAR DO FINAL
                    if (
                        nextHomePosition <= finalHomeIndex
                    ) {

                        piece.homePosition =
                            nextHomePosition;

                    }

                }

                // PATH NORMAL
                else {

                    // MOVIMENTO NORMAL
                    piece.position += diceValue;

                    // LOOP TABULEIRO
                    if (
                        piece.position >= path.length
                    ) {

                        piece.position =
                            piece.position % path.length;

                    }

                    // CELL NOVA
                    const currentCell =
                        path[piece.position];

                    // RED
                    if (

                        piece.color === "red"
                        &&
                        currentCell === 7

                    ) {

                        piece.homePosition = 0;

                    }

                    // GREEN
                    else if (

                        piece.color === "green"
                        &&
                        currentCell === 105

                    ) {

                        piece.homePosition = 0;

                    }

                    // BLUE
                    else if (

                        piece.color === "blue"
                        &&
                        currentCell === 119

                    ) {

                        piece.homePosition = 0;

                    }

                    // YELLOW
                    else if (

                        piece.color === "yellow"
                        &&
                        currentCell === 217

                    ) {

                        piece.homePosition = 0;

                    }

                }

            }

            // CAPTURA
            checkCapture(piece);

            // RESETAR DADO
            diceValue = 0;

            diceResult.textContent =
                "🎲";

            // RENDER
            renderPieces();

        };

        // DESCOBRIR EM QUAL CELL A PEÇA ESTÁ
        // DESCOBRIR EM QUAL CELL A PEÇA ESTÁ
        let cellIndex;

        // PEÇA NA BASE
        if (piece.position === -1) {

            cellIndex =
                basePositions[piece.color]
                [piece.baseIndex];

        }

        // PEÇA NA HOME
        else if (
            piece.homePosition !== -1
        ) {

            cellIndex =
                homePaths[piece.color]
                [piece.homePosition];

        }

        // PEÇA NO PATH NORMAL
        else {

            cellIndex =
                path[piece.position];

        }

        // PEGAR CELL
        const cell =
            cells[cellIndex];

        // POSIÇÃO DA CELL NA TELA
        const rect =
            cell.getBoundingClientRect();

        const boardRect =
            boardContainer.getBoundingClientRect();

        const x =
            rect.left - boardRect.left;

        const y =
            rect.top - boardRect.top;

        const cellSize =
            rect.width;

        // ENCONTRAR PEÇAS NA MESMA CELL
        const piecesInCell = pieces.filter(p => {

            let pCellIndex;

            // BASE
            if (p.position === -1) {

                pCellIndex =
                    basePositions[p.color]
                    [p.baseIndex];

            }

            // HOME
            else if (
                p.homePosition !== -1
            ) {

                pCellIndex =
                    homePaths[p.color]
                    [p.homePosition];

            }

            // PATH NORMAL
            else {

                pCellIndex =
                    path[p.position];

            }

            return pCellIndex === cellIndex;

        });

        // POSIÇÃO DA PEÇA NO STACK
        const stackPosition =
            piecesInCell.findIndex(
                p => p.id === piece.id
            );

        // OFFSETS
        const gridSize =
            Math.ceil(
                Math.sqrt(
                    piecesInCell.length
                )
            );

        const spacing =
            cellSize / (gridSize + 1);

        const row =
            Math.floor(
                stackPosition / gridSize
            );

        const col =
            stackPosition % gridSize;

        const offsetX =
            (col - (gridSize - 1) / 2)
            * spacing;

        const offsetY =
            (row - (gridSize - 1) / 2)
            * spacing;

        // TAMANHO
        let pieceSize =
            cellSize * 0.6;

        if (piecesInCell.length > 1) {

            pieceSize =
                cellSize / (gridSize + 0.8);

        }

        pieceElement.style.width =
            `${pieceSize}px`;

        pieceElement.style.height =
            `${pieceSize}px`;

        // POSIÇÃO FINAL
        let centerX =
            x + cellSize / 2;

        let centerY =
            y + cellSize / 2;

        // PEÇA NA BASE?
        if (piece.position === -1) {

            centerX =
                x + cellSize;

            centerY =
                y + cellSize;

        }

        pieceElement.style.left =
            `${centerX + offsetX}px`;

        pieceElement.style.top =
            `${centerY + offsetY}px`;

        pieceElement.style.transform =
            "translate(-50%, -50%)";

        // ADICIONAR NA LAYER DAS PEÇAS
        piecesLayer.appendChild(
            pieceElement
        );

    });

}

renderPieces();

let diceValue = 0;

const rollDice =
    document.getElementById("rollDice");

const diceResult =
    document.getElementById("diceResult");

rollDice.addEventListener("click", () => {

    // IMPEDIR ROLAR DOIS DADOS
    if (diceValue !== 0) {
        return;
    }

    diceValue =
        Math.floor(Math.random() * 6) + 1;

    diceResult.textContent =
        `🎲 ${diceValue}`;

});

const startIndexes = {

    red: path.indexOf(23),   // red
    green: path.indexOf(91),   // green
    blue: path.indexOf(133),  // blue
    yellow: path.indexOf(201)   // yellow
};

function checkCapture(currentPiece) {

    // CASA ATUAL
    const currentCell =
        path[currentPiece.position];

    // PROCURAR INIMIGOS
    pieces.forEach(piece => {

        // IGNORAR A PRÓPRIA
        if (piece.id === currentPiece.id) {
            return;
        }

        // IGNORAR MESMA COR
        if (piece.color === currentPiece.color) {
            return;
        }

        // IGNORAR PEÇAS NA BASE
        if (piece.position === -1) {
            return;
        }

        // CASA DA PEÇA
        const pieceCell =
            path[piece.position];

        // MESMA CASA?
        if (pieceCell !== currentCell) {
            return;
        }

        // SAFE ZONE?
        if (
            safeCells.includes(
                currentPiece.position)
        ) {
            return;
        }

        // IGNORAR HOME
        if (
            piece.homePosition !== -1
        ) {
            return;
        }
        // CAPTURA
        piece.position = -1;

    });

}

const cheatButtons =
    document.querySelectorAll(".cheat-btn");

cheatButtons.forEach(button => {

    button.addEventListener("click", () => {

        // JÁ TEM DADO
        if (diceValue !== 0) {
            return;
        }

        diceValue =
            Number(button.innerText);

        diceResult.textContent =
            `🎲 ${diceValue}`;

    });

});
