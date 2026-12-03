var smallestStringWithSwaps = function (s, pairs) {
  const parent = Array.from({ length: s.length }, (_, i) => i);

  // Find the root parent
  function find(x) {
    if (parent[x] === x) {
      return x;
    }

    return (parent[x] = find(parent[x]));
  }

  // Connect two indexes
  function union(a, b) {
    let rootA = find(a);
    let rootB = find(b);

    if (rootA !== rootB) {
      parent[rootB] = rootA;
    }
  }

  // Step 1: Connect indexes
  for (let [a, b] of pairs) {
    union(a, b);
  }

  // Step 2: Collect characters by group
  const groups = {};

  for (let i = 0; i < s.length; i++) {
    let root = find(i);

    if (!groups[root]) {
      groups[root] = [];
    }

    groups[root].push(s[i]);
  }

  // Step 3: Sort each group
  for (let root in groups) {
    groups[root].sort();
  }

  // Step 4: Build the smallest string
  const result = [];

  for (let i = 0; i < s.length; i++) {
    let root = find(i);

    result.push(groups[root].shift());
  }

  return result.join("");
};
