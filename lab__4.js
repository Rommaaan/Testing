function bfs(graph, start, target) {
  const queue = [start];
  const visited = new Set([start]);
  const prev = {};

  while (queue.length > 0) {
    const node = queue.shift();

    if (node === target) {
      const path = [];
      let curr = node;
      while (curr !== undefined) {
        path.unshift(curr);
        curr = prev[curr];
      }
      return path;
    }

    for (const neighbor of graph[node] || []) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        prev[neighbor] = node;
        queue.push(neighbor);
      }
    }
  }

  return target !== undefined ? null : Array.from(visited);
}

// Пример использования:
const graph = {
  A: ['B', 'C'],
  B: ['A', 'D', 'E'],
  C: ['A', 'F'],
  D: ['B'],
  E: ['B', 'G'],
  F: ['C'],
  G: ['E']
};

console.log(bfs(graph, 'A'));          // ['A', 'B', 'C', 'D', 'E', 'F', 'G']
console.log(bfs(graph, 'A', 'G'));     // ['A', 'B', 'E', 'G']
console.log(bfs(graph, 'A', 'Z'));     // null