/* Q1:
Buatlah fungsi dengan input array of number untuk mengurutkan angka dari terbesar ke terkecil dengan manual tanpa fungsi bawaan javascript
Input : [1, 2, 4, 3, 5, 3, 2, 1]			Expected Output : [5, 4, 3, 3, 2, 2, 1, 1]
*/

function SortingDescending(numbers) {
    const length = numbers.length;
    for (let i = 0; i < length - 1; i++) {
        for (let j = 0; j < length - 1 - i; j++) {
            if (numbers[j] < numbers[j + 1]) {
                const temp = numbers[j];
                numbers[j] = numbers[j + 1];
                numbers[j + 1] = temp;
            }
        }
    }
    return numbers;
}

// Contoh penggunaan:
const inputArray = [1, 2, 4, 3, 5, 3, 2, 1];
console.log(SortingDescending(inputArray)); // Output: [5, 4, 3, 3, 2, 2, 1, 1]

const inputArray2 = [1, 2, 7, 4, 5, 3, 6, 1];
console.log(SortingDescending(inputArray2)); // Output: [7, 6, 5, 4, 3, 2, 1, 1]