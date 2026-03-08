let compliments = [
    "C 8 марта! Здоровья, счастья, любви",
    "С 8 марта! Спасибо за все!",
    "Самой красивой маме с 8 марта!"
];

function generate() {
    let compliment = compliments[Math.floor(Math.random() * compliments.length)];

    document.getElementById("output").innerText = compliment;
}

