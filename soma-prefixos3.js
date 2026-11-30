const nums = [3, 4, -2, -7, 1];

const prefixo = new Array(nums.length);

prefixo[0] = nums[0];

let menor = prefixo[0];

for (let i = 1; i < nums.length; i++){
  prefixo[i] = nums[i] + prefixo[i - 1];

  if (prefixo[i] < menor) {
    menor = prefixo[i];
  }
}

if (menor < 0) prefixo[0] += -menor + 1;

for (let i = 1; i < nums.length; i++){
  prefixo[i] = nums[i] + prefixo[i - 1];
}

console.log(prefixo);
