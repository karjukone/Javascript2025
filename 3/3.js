const s1 = prompt('Enter side1: ');
const s2 = prompt('Enter side2: ');
const s3 = prompt('Enter side3: ');


if(s1 == s2 && s2 == s3) {
    document.querySelector('#p').innerHTML = 'equilateral (all sides are equal)'
}
else if (s1 == s2 || s2 == s3|| s1 == s3) {
    document.querySelector('#p').innerHTML = 'isosceles (two sides are equal)'
} 
else {
    document.querySelector('#p').innerHTML = 'scalene (no sides are equal)'
}
