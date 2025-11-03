let selectedTool = 'shovel';
let selectedPlant = null;
const grid = document.getElementById('grid');

class Plant {
    constructor(type) {
        this.type = type;
        this.growth = 0;
        this.isAlive = true;
    }
    
    grow() {
        if (this.isAlive) {
            this.growth = Math.min(100, this.growth + 10);
            console.log(`${this.type} растет: ${this.growth}%`);
        }
    }
    
    getEmoji() {
        if (!this.isAlive) return '💀';
        
        if (this.type === 'potato') {
            if (this.growth < 33) return '🌱';
            if (this.growth < 66) return '🥔';
            return '🍠';
        } else if (this.type === 'cactus') {
            if (this.growth < 33) return '🌵';
            if (this.growth < 66) return '🌵';  
            return '🌵';
        }
    }
}

// Создаем сетку 5x5
for(let i = 0; i < 25; i++) {
    const cell = document.createElement('div');
    cell.className = 'cell dirt';
    cell.innerHTML = '🟫';
    cell.onclick = () => handleCellClick(i);
    grid.appendChild(cell);
}

function selectTool(tool) {
    selectedTool = tool;
    selectedPlant = null;
    updateButtonStyles();
}

function selectPlant(plant) {
    selectedPlant = plant;
    selectedTool = 'plant';
    updateButtonStyles();
}

function updateButtonStyles() {
    document.querySelectorAll('button').forEach(btn => {
        btn.classList.remove('selected');
    });
    
    if (selectedTool === 'shovel') {
        document.getElementById('shovel-btn').classList.add('selected');
    } else if (selectedTool === 'water') {
        document.getElementById('water-btn').classList.add('selected');
    } else if (selectedTool === 'plant') {
        if (selectedPlant === 'potato') {
            document.getElementById('potato-btn').classList.add('selected');
        } else if (selectedPlant === 'cactus') {
            document.getElementById('cactus-btn').classList.add('selected');
        }
    }
}

function handleCellClick(index) {
    const cell = grid.children[index];
    
    // ЛОПАТА: убираем растения или меняем землю/воду
    if(selectedTool === 'shovel') {
        // ЕСЛИ ЕСТЬ РАСТЕНИЕ - УДАЛЯЕМ ЕГО
        if(cell.plant) {
            cell.plant = null;
            cell.innerHTML = '🟫';
            console.log('Растение удалено лопатой');
            return;
        }
        
        // ЕСЛИ РАСТЕНИЙ НЕТ - МЕНЯЕМ ТИП КЛЕТКИ
        if(cell.classList.contains('dirt')) {
            cell.className = 'cell water';
            cell.innerHTML = '💧';
            cell.plant = null;
        } else {
            cell.className = 'cell dirt';
            cell.innerHTML = '🟫';
            cell.plant = null;
        }
    }
    // ПОЛИВ: временно показываем воду
    else if(selectedTool === 'water') {
        if(cell.classList.contains('dirt')) {
            cell.innerHTML = '💦';
            setTimeout(() => {
                if(cell.classList.contains('dirt') && cell.plant) {
                    cell.innerHTML = cell.plant.getEmoji();
                } else if(cell.classList.contains('dirt')) {
                    cell.innerHTML = '🟫';
                }
            }, 500);
        }
    }
    // ПОСАДКА: сажаем выбранное растение
    else if(selectedTool === 'plant' && selectedPlant) {
        if(cell.classList.contains('dirt') && !cell.plant) {
            cell.plant = new Plant(selectedPlant);
            cell.innerHTML = cell.plant.getEmoji();
            console.log(`Посажен ${selectedPlant}`);
        }
    }
}

// Игровой цикл для роста растений
setInterval(() => {
    const cells = grid.children;
    for (let i = 0; i < cells.length; i++) {
        const cell = cells[i];
        if (cell.plant && cell.classList.contains('dirt')) {
            cell.plant.grow();
            cell.innerHTML = cell.plant.getEmoji();
        }
    }
}, 2000);

// Добавляем обработчики событий для кнопок
document.getElementById('shovel-btn').addEventListener('click', () => selectTool('shovel'));
document.getElementById('water-btn').addEventListener('click', () => selectTool('water'));
document.getElementById('potato-btn').addEventListener('click', () => selectPlant('potato'));
document.getElementById('cactus-btn').addEventListener('click', () => selectPlant('cactus'));

updateButtonStyles();
