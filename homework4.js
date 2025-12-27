const count = 1000;
const minAllowedNumber = 100;
const maxAllowedNumber = 1000;

function checkProbabilityTheory(count) {
  let evenCount = 0;
  let oddCount = 0

  function randomInt(minAllowedNumber, maxAllowedNumber) {
    return Math.floor(Math.random() * (maxAllowedNumber - minAllowedNumber + 1)) + minAllowedNumber;
  };
  for (let i = 1; i <= count; i++) {
      if (randomInt(minAllowedNumber, maxAllowedNumber) % 2 === 0){
        evenCount += 1;
      } else {
        oddCount += 1
      };
  }
  const evenPercentage = (evenCount / count) * 100;
  const oddPercentage = (oddCount / count) * 100;

  console.log(`Generated numbers: ${count}`);
  console.log(`Even: ${evenCount}`);
  console.log(`Odd: ${oddCount}`);
  console.log(`Even percentage: ${evenPercentage.toFixed(2)}%`);
  console.log(`Odd percentage: ${oddPercentage.toFixed(2)}%`);
  console.log('With a higher count, the result is closer to 50/50.');
}

checkProbabilityTheory(count);