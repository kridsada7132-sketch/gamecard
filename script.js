const ranks = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
const suits = ['heart', 'diamond', 'club', 'spade'];

let deck = [];
let currentDeck = [];

const deckElement = document.getElementById('deck');
const drawnCardContainer = document.getElementById('drawn-card-container');
const commandTextElement = document.getElementById('command-text');
const startButton = document.getElementById('startButton');
const drawButton = document.getElementById('drawButton');

function createDeck() {
    deck = [];
    suits.forEach(suit => {
        ranks.forEach(rank => {
            let command = '';
            switch (rank) {
                case 'A':
                    command = 'ดื่มคนเดียว';
                    image = 'a_card.png';
                    break;
                case '2':
                    command = 'หาเพื่อนดื่ม 1 คน';
                    image = '2_card.png';
                    break;
                case '3':
                    command = 'หาเพื่อนดื่ม 2 คน';
                    image = '3_card.png';
                    break;
                case '4':
                    command = 'คนซ้ายดื่ม';
                    image = '4_card.png';
                    break;
                case '5':
                    command = 'ดื่มทั้งหมด';
                    image = '5_card.png';
                    break;
                case '6':
                    command = 'คนขวาดื่ม';
                    image = '6_card.png';
                    break;
                case '7':
                    command = 'ดวลปอด';
                    image = '7_card.png';
                    break;
                case '8':
                    command = 'Relax ทุกคนพักผ่อนได้ตามอัธยาศัย';
                    image = '8_card.png';
                    break;
                case '9':
                    command = 'มินิเกม';
                    image = '9_card.png';
                    break;
                case '10':
                    command = 'ทาแป้ง';
                    image = '10_card.png';
                    break;
                case 'J':
                    command = 'จับหน้า';
                    image = 'j_card.png';
                    break;
                case 'Q':
                    command = 'แหม่มเพื่อนไม่คบ';
                    image = 'q_card.png';
                    break;
                case 'K':
                    command = 'ทำตามกฎที่ตกลงกันก่อนเริ่มเกม';
                     image = 'k_card.png';
                    break;
            }

            deck.push({ rank, suit, command });
        });
    });
}

function shuffle(array) {
    let currentIndex = array.length, randomIndex;
    while (currentIndex !== 0) {
        randomIndex = Math.floor(Math.random() * currentIndex);
        currentIndex--;
        [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
    }
    return array;
}

function startGame() {
    createDeck(); // สร้างสำรับไพ่ใหม่
    currentDeck = shuffle([...deck]); // สับไพ่
    
    startButton.classList.add('hidden');
    drawButton.classList.remove('hidden');
    
    commandTextElement.textContent = "กด 'จั่วไพ่' เพื่อเริ่มเล่น";
    drawnCardContainer.innerHTML = '';
    deckElement.style.display = 'block';
}

function drawCard() {
    if (currentDeck.length > 0) {
        const drawnCard = currentDeck.pop();
        
        // สร้าง HTML สำหรับการ์ดที่จั่วได้
        const cardElement = document.createElement('div');
        cardElement.className = 'card front';
        
        // ใช้ <img> แทนการแสดง rank และ suit
        cardElement.innerHTML = `
            <img src="images/${drawnCard.image}" alt="Card ${drawnCard.rank}" style="width: 100%; height: 100%; object-fit: cover; border-radius: 10px;">
        `;
        
        drawnCardContainer.innerHTML = '';
        drawnCardContainer.appendChild(cardElement);

        commandTextElement.textContent = drawnCard.command;

    } else {
        commandTextElement.textContent = "ไพ่หมดแล้ว! กด 'เริ่มเกม' เพื่อเล่นใหม่";
        drawButton.classList.add('hidden');
        startButton.classList.remove('hidden');
    }
}

startButton.addEventListener('click', startGame);
drawButton.addEventListener('click', drawCard);