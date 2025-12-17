const container = document.querySelector('.container')

for(let i = 0; i < 16; i++) {
    const row = document.createElement('div')
    row.className = 'row'
    for(let j = 0; j < 16; j++) {
        const column = document.createElement('div')
        column.className = 'column'
        row.appendChild(column)
    }

    container.appendChild(row)
}

container.addEventListener('mouseover', (e) => {
    if(!e.target || e.target.className !== 'column') return

    e.target.style.backgroundColor = 'rgba(0, 0, 0, 4)'
})