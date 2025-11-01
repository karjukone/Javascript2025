const score = prompt('Enter your score: ');

if (score <= 40 && score >= 0) {
    document.querySelector('#p').innerHTML = 'Your grade is: 0';
}
else if (score <= 51 && score >= 40) {
    document.querySelector('#p').innerHTML = 'Your grade is: 1';
}
else if (score <= 63 && score >= 52) {
    document.querySelector('#p').innerHTML = 'Your grade is: 2';
}
else if (score <= 75 && score >= 64) {
    document.querySelector('#p').innerHTML = 'Your grade is: 3';
}
else if (score <= 87 && score >= 76) {
    document.querySelector('#p').innerHTML = 'Your grade is: 4';
}
else {
    document.querySelector('#p').innerHTML = 'Your grade is: 5';
}