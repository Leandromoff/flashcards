// Baralho de flashcards
const flashcards = [
    { english: 'Plate', portuguese: 'Prato' },
    { english: 'Fork', portuguese: 'Garfo' },
    { english: 'Spoon', portuguese: 'Colher' },
    { english: 'Knife', portuguese: 'Faca' },
    { english: 'Cup', portuguese: 'Copo' },
    { english: 'Pan', portuguese: 'Panela' },
    { english: 'Mug', portuguese: 'Caneca' },
    { english: 'Dishwasher', portuguese: 'Lava-louças' },
    { english: 'Refrigerator', portuguese: 'Geladeira' },
    { english: 'Microwave', portuguese: 'Micro-ondas' }
];

let currentCard = 0;
let showTranslation = false;

// Exibe o flashcard atual
function displayCard() {
    const cardText = document.getElementById('cardText');
    if (showTranslation) {
        cardText.textContent = flashcards[currentCard].portuguese;
    } else {
        cardText.textContent = flashcards[currentCard].english;
    }
}

// Função para mostrar a tradução
function showTranslation() {
    showTranslation = true;
    displayCard();
    document.getElementById('showTranslationButton').disabled = true;
}

// Navegar para o próximo flashcard
function nextCard() {
    if (currentCard < flashcards.length - 1) {
        currentCard++;
    } else {
        currentCard = 0; // Volta ao primeiro card
    }
    showTranslation = false;
    document.getElementById('showTranslationButton').disabled = false;
    displayCard();
}

// Navegar para o flashcard anterior
function prevCard() {
    if (currentCard > 0) {
        currentCard--;
    } else {
        currentCard = flashcards.length - 1; // Vai para o último card
    }
    showTranslation = false;
    document.getElementById('showTranslationButton').disabled = false;
    displayCard();
}

// Inicializar o primeiro flashcard
displayCard();
