const container = document.querySelector('.container')
const setSizeBtn = document.querySelector('#setSize')
let gridSize = 16

function fillGrid(size) {
    for(let i = 0; i < size; i++) {
        const row = document.createElement('div')
        row.className = 'row'
        for(let j = 0; j < size; j++) {
            const column = document.createElement('div')
            column.className = 'column'
            row.appendChild(column)
        }

        container.appendChild(row)
    }
}

fillGrid(gridSize)

container.addEventListener('mouseover', (e) => {
    if(!e.target || e.target.className !== 'column') return

    e.target.style.backgroundColor = 'rgba(0, 0, 0, .7)'
})

setSizeBtn.addEventListener('click', () => {
    const amount = prompt("Set grid amount size from 0 - 100")
    if(!Number.isInteger(Number(amount))) {
        alert("Input wasn't a number")
        return
    }

    if(amount < 0 || amount > 100) {
        alert("Please input amount only inside the ranges 0 - 100")
        return
    }

    gridSize = amount
    container.innerHTML = ''
    fillGrid(gridSize)

    gridSize = amount
})