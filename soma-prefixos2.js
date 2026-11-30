const nums = [3, 4, 6, 2, 7];

let prefixo = new Array(nums.length);

prefixo[0] = nums[0];

for (let i = 1; i < nums.length; i++) {
  prefixo[i] = prefixo[i - 1] + nums[i];
}

console.log(prefixo);

let count = 0;

for (let i = 0; i < prefixo.length - 1; i++) {
  let prevPercent = prefixo[i];
  let lastValue = prefixo[prefixo.length - 1];
  let nextPercent = lastValue - prevPercent;
  let result = prevPercent > nextPercent;

  if (result) count++;
  
  console.log(`${prevPercent}% | ${nextPercent}% = ${result}`);
}

console.log(count);
