Array.prototype.rotate = function(count) {
    for (let i = 0; i < count; i++) {
        this.push(this.shift());
    }
    return this;
}

let arr = [2, 4, 15, 31];
console.log(arr.rotate(2).join(' '));
