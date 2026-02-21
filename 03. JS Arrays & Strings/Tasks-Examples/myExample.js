function solvePop() {
    let nums = [10, 20, 30, 40, 50, 60, 70];
    console.log(nums.length);
    console.log(nums.pop());
    console.log(nums.length);
    console.log(nums);
}

function solvePush() {
    let nums = [10, 20, 30, 40, 50, 60, 70];
    console.log(nums.length);
    console.log(nums.push(80));
    console.log(nums);
}

function solveShift() {
    let nums = [10, 20, 30, 40, 50, 60, 70];
    console.log(nums.length);
    console.log(nums.shift());
    console.log(nums);
}

function solveUnshift() {
    let nums = [40, 50, 60];
    console.log(nums.length);
    console.log(nums.unshift(30));
    console.log(nums.unshift(10, 20));
    console.log(nums);
}

function solveSplice() {
    let nums = [1, 3, 4, 5, 6];
    nums.splice(1, 0, 2);
    console.log(nums);
    nums.splice(4, 1, 19);
    console.log(nums);
    let el = nums.splice(2, 1);
    console.log(nums);
    console.log(el);
}

function solveSlice() {
    let fruits = ['Banana', 'Orange', 'Lemon', 'Apple'];
    let citrus = fruits.slice(1, 3);
    let fruitsCopy = fruits.slice();
    console.log(fruits);
    console.log(citrus);
    console.log(fruitsCopy);
}

function solveIncludes() {
    let arr = ['a', 'b', 'c'];
    console.log(arr.includes('a', 0));
    console.log(arr.includes('a', -1));
    console.log(arr.includes('a', -3));
}

function solveForEach() {
    const items = ['item1', 'item2', 'item3'];
    const copy = [];

    // for (let i = 0; i < items.length; i++) {
    //     copy.push(items[i]);
    // }

    items.forEach(item => { copy.push(item); })

    console.log(copy);
}

function solveMap() {
    let numbers = [1, 4, 9];
    let roots = numbers.map(function(num) {
        return Math.sqrt(num);
    });

    console.log(numbers);
    console.log(roots);
}

function solveFind() {
    let array = [5, 12, 8, 130, 44];
    let found = array.find(function(element) {
        return element > 10;
    });

    console.log(found);
}

function solveFliter() {
    let fruits = ['apple', 'banana', 'grapes', 'mango', 'orange'];

    function filterItems(arr, query) {
        return arr.filter(function(el) {
            return el.toLowerCase().indexOf(query.toLowerCase()) !== -1;
        });
    };

    console.log(filterItems(fruits, 'an'));
}

function solveSubstring(text, start, count) {
    const result = text.substring(start, start + count);
    console.log(result);
}
 
solveSubstring('JavaScript', 4, 6);