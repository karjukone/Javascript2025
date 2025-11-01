'use strict';
const temp = prompt('Enter tempature in celcius: ');
let newTemp = temp * 9/5 + 32;
document.querySelector('#tempature').innerHTML = temp + ' celcius: ' + newTemp + ' fahrentheit' ; 
