// 0 - 7
function getMoves([x, y]: [number, number]): number[][] {
  let moves = [
    [x + 2, y + 1],
    [x + 2, y - 1],
    [x - 2, y + 1],
    [x - 2, y - 1],
    [x + 1, y + 2],
    [x + 1, y - 2],
    [x - 1, y + 2],
    [x - 1, y - 2],
  ];

  return moves.filter(([x, y]) => x >= 0 && x < 8 && y >= 0 && y < 8);
}

function knightMoves(start: number[], end: number[]) {
  let queue: number[][] = [start];
  let visited: Record<string, boolean> = {};
  visited[start.join(",")] = true;

  let cameFrom: Record<string, string | null> = {};
  cameFrom[start.join(",")] = null;

  while (queue.length > 0) {
    let curr = queue.shift();
    if (!curr) continue;

    if (curr[0] === end[0] && curr[1] === end[1]) {
      let path: number[][] = [];
      let key: string | null = curr.join(",");

      while (key !== null) {
        let [x, y] = key.split(",").map(Number);
        path.push([x, y]);
        key = cameFrom[key];
      }

      return path.reverse();
    }

    let neight = getMoves([curr[0], curr[1]]);
    for (let move of neight) {
      let mKey = move.join(",");
      if (!visited[mKey]) {
        visited[mKey] = true;

        cameFrom[mKey] = curr.join(",");

        queue.push(move);
      }
    }
  }
}
console.log(knightMoves([3,3],[4,3]));





// console.log(getMoves([4, 2]));
