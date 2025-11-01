const number = prompt('Enter natural number: ');
let sum = 0;

for (let i = 1; i <= number; i++) {
    sum += i;
}

document.querySelector('#p').innerHTML = 'The sum of all natural numbers up to ' + number + ': ' + sum;