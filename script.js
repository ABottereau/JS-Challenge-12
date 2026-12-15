'use strict';

const data1 = [17, 21, 23];
const data2 = [12, 5, -5, 0, 4];

data1.forEach((value, index) => {
    if (index === 0) {
        console.log(`${value} degrés dans ${index + 1} jour`);
    } else {
        console.log(`${value} degrés dans ${index + 1} jours`);
    }
})

data2.forEach((value, index) => {
    if (index === 0) {
        console.log(`${value} degrés dans ${index + 1} jour`);
    } else {
        console.log(`${value} degrés dans ${index + 1} jours`);
    }
})