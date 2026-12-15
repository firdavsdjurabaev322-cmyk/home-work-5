function circleArea(r) {
    return Math.PI * r * r;
}

alert(circleArea(1));
alert(circleArea(5));
alert(circleArea(10));


function max3(a, b, c) {
    if (a > b && a > c) {
        return a;
    } else if (b > a && b > c) {
        return b;
    } else {
        return c;
    }
}

alert(max3(5, 10, 7));


function ageGroup(age) {
    if (age < 12) {
        return "Ребёнок";
    } else if (age <= 17) {
        return "Подросток";
    } else {
        return "Взрослый";
    }
}

alert(ageGroup(15));