const nums = [4, 8, 5, 9, 1, 3];

const prefixo = new Array(nums.length);

const limit = 15;

const queriesArray = [
  [0, 2],
  [1, 4],
  [3, 5]
];

const resBools = new Array(queriesArray.length);

prefixo[0] = nums[0]

for (let i = 1; i < nums.length; i++) {
  prefixo[i] = nums[i] + prefixo[i - 1];
}

for (let i = 0; i < queriesArray.length; i++) {
  let inicio = queriesArray[i][0];
  let fim = queriesArray[i][1];

  let res = 0;

  if (inicio == 0) {
    res = prefixo[fim];
  } else {
    res = prefixo[fim] - prefixo[inicio - 1];
  };

  resBools[i] = res < limit;

  console.log(res);
}

for (let i = 0; i < resBools.length; i++){
  console.log(resBools[i]);
}
