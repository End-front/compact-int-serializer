const ALPHABET =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
const BITS_COMPRESS = 9;
const BITS_DECOMPRESS = 6;

function serialize(numbers) {
  let result = "";
  let bitString = "";

  for (const number of numbers) {
    if (number < 1 || number > 300) throw new Error("Number out of range");
    bitString += (number - 1).toString(2).padStart(BITS_COMPRESS, "0");
  }

  for (let i = 0; i < bitString.length; i += BITS_DECOMPRESS) {
    const chunk = bitString
      .slice(i, i + BITS_DECOMPRESS)
      .padEnd(BITS_DECOMPRESS, "0");
    const index = parseInt(chunk, 2);
    result += ALPHABET[index];
  }
  return result;
}

function deserialize(str) {
  let numbers = [];
  let bitString = "";

  for (const symbol of str) {
    const index = ALPHABET.indexOf(symbol);
    if (index === -1) throw new Error("Invalid character in input");
    bitString += index.toString(2).padStart(6, "0");
  }

  for (let i = 0; i < bitString.length; i += BITS_DECOMPRESS) {
    const chunk = bitString.slice(i, i + BITS_DECOMPRESS);
    if (chunk.length < BITS_DECOMPRESS) break;
    numbers.push(parseInt(chunk, 2) + 1);
  }
  return numbers;
}

function testCompression(set) {
  const original = set.join(",");
  const compressed = serialize(set);
  const decompressed = deserialize(compressed).sort((a, b) => a - b);

  const ratio = original.length / compressed.length;

  console.log("--------------------------------");
  console.log(`"Начальная строка": ${original}`);
  console.log(`"Сжатая строка": ${compressed}`);
  console.log(`"Степень сжатия": ${ratio.toFixed(2)}`);
  console.log("--------------------------------");
}

console.log("1. Простейший короткий");
testCompression([1, 2, 3, 4, 5]);

console.log("2. Случайные 50 чисел");
testCompression(
  Array.from({ length: 50 }, () => Math.floor(Math.random() * 300) + 1)
);

console.log("3. 100 чисел");
testCompression(
  Array.from({ length: 100 }, () => Math.floor(Math.random() * 300) + 1)
);

console.log("4. 500 чисел");
testCompression(
  Array.from({ length: 500 }, () => Math.floor(Math.random() * 300) + 1)
);

console.log("5. 1000 чисел");
testCompression(
  Array.from({ length: 1000 }, () => Math.floor(Math.random() * 300) + 1)
);

console.log("6. Все числа 1 знака (1..9)");
testCompression([...Array(9).keys()].map((i) => i + 1));

console.log("7. Все числа 2 знака (10..99)");
testCompression([...Array(90).keys()].map((i) => i + 10));

console.log("8. Все числа 3 знака (100..300)");
testCompression([...Array(201).keys()].map((i) => i + 100));

console.log("9. Каждого числа по 3 раза");
testCompression([...Array(300).keys()].flatMap((i) => [i + 1, i + 1, i + 1]));
