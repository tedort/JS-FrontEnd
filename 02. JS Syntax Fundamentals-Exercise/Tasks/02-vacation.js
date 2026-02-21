function solve (groupCount, groupType, day) {
    let singlePrice;

    if (groupType == 'Students') {
        if (day == 'Friday') {
            singlePrice = 8.45;
        } else if (day == 'Saturday') {
            singlePrice = 9.80;
        } else if (day == 'Sunday') {
            singlePrice = 10.46;
        }
    }

    else if (groupType == 'Business') {
        if (day == 'Friday') {
            singlePrice = 10.90;
        } else if (day == 'Saturday') {
            singlePrice = 15.60;
        } else if (day == 'Sunday') {
            singlePrice = 16;
        }
    }

    else if (groupType == 'Regular') {
        if (day == 'Friday') {
            singlePrice = 15;
        } else if (day == 'Saturday') {
            singlePrice = 20;
        } else if (day == 'Sunday') {
            singlePrice = 22.50;
        }
    }

    let totalPrice = singlePrice * groupCount;

    if (groupType == 'Students' && groupCount >= 30) {
        totalPrice -= totalPrice * 0.15;
    }
    else if (groupType == 'Business' && groupCount >= 100) {
        totalPrice -= singlePrice * 10;
    }
    else if (groupType == 'Regular' && groupCount >= 10 && groupCount <= 20) {
        totalPrice -= totalPrice * 0.05;
    }

    console.log(`Total price: ${totalPrice.toFixed(2)}`);
}

solve(40, 'Regular', 'Saturday');