const container = document.querySelector('.container')
const setSizeBtn = document.querySelector('#setSize')
const randomizeColor = {
    button: document.querySelector('#randomColor'),
    state: false
}
const setGradient = {
    button: document.querySelector('#setGradient'),
    state: false
}
const clearBtn = document.querySelector('#clear')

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

function getRandomColor() {
    return `rgb(
        ${Math.floor(Math.random() * 256)},
        ${Math.floor(Math.random() * 256)},
        ${Math.floor(Math.random() * 256)}
    )`
}

fillGrid(gridSize)

container.addEventListener('mouseover', (e) => {
    if(!e.target || e.target.className !== 'column') return
    let color = 'rgba(0, 0, 0, .7)'

    if(randomizeColor.state) {
        color = getRandomColor()
    }

    if(setGradient.state) {
        const opacity = e.target.style.opacity
        e.target.style.opacity = Number(opacity) + .1

        if (e.target.style.opacity > 1.1) {
            e.target.style.opacity = .1
        }

    } else {
        e.target.style.opacity = 1
    }

    e.target.style.backgroundColor = color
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

randomizeColor.button.addEventListener('click', () => {
    randomizeColor.state = !randomizeColor.state

    randomizeColor.button.classList.toggle('active')
})

setGradient.button.addEventListener('click', () => {
    setGradient.state = !setGradient.state

    setGradient.button.classList.toggle('active')
})

clearBtn.addEventListener('click', () => {
    container.innerHTML = ''
    fillGrid(gridSize)
})