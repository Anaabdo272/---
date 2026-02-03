let count = 0;

const bead = document.getElementById('bead');
const countButton = document.getElementById('countButton');
const resetButton = document.getElementById('resetButton');

function incrementCount() {
    count++;
    bead.textContent = count;
}

// زر العد
countButton.addEventListener('click', incrementCount);

// زر إعادة التعيين
resetButton.addEventListener('click', function () {
    count = 0;
    bead.textContent = count;
});

// السهم ↑ من الكيبورد
document.addEventListener('keydown', function (event) {
    if (event.key === 'ArrowUp') {
        incrementCount();
    }
});
