// 1-mashq
function createCounter() {
  let count = 0;
  return {
    increment: () => ++count,
    decrement: () => --count,
    getCount: () => count
  };
}
// 2-mashq
async function fetchData(id) {
  return new Promise(resolve => setTimeout(() => resolve(`Data ${id}`), 1000));
}

async function parallel() {
  const [a, b, c] = await Promise.all([fetchData(1), fetchData(2), fetchData(3)]);
  console.log(a, b, c);
}

async function sequential() {
  console.log(await fetchData(1));
  console.log(await fetchData(2));
}
