const nums = [6, 2, 5, 8, 1];

const k = 1;

const n = nums.length;

let prefixo = new Array(n);

prefixo[0] = nums[0];

for (let i = 1; i < n; i++) {
  prefixo[i] = nums[i] + prefixo[i - 1];
}

let medias = new Array(n);

for (let i = 0; i < n; i++) {
  let esq = i - k;
  let dir = i + k;

  if (esq < 0 || dir > n - 1) {
    medias[i] = -1;
  } else {
    let calc = prefixo[dir] - (esq > 0 ? prefixo[esq - 1] : 0);

    medias[i] = calc / (k * 2 + 1);
  }

  console.log(`${esq} - ${i} - ${dir}`);
  
}

console.log(medias);
