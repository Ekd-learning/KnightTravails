"use strict";

// class knightPath {
//   moves;
//   length;
//   constructor(moves, length) {
//     this.moves = moves;
//     this.length = length;
//   }
//   print() {
//     if (!moves) return "no possible moves!";
//     let str = `You made it in ${this.length}! Here's your path:\n`;
//     for (let i = 0; i < arr.length; i++) {
//       str = str.concat("[" + arr[i] + "]");
//       if (i !== arr.length - 1) str = str.concat("\n");
//     }
//     console.log(str);
//   }
// }

// print 2D array
const printArray = function (arr) {
  if (!arr) return "empty array";
  let str = "[";
  for (let i = 0; i < arr.length; i++) {
    str = str.concat("[" + arr[i] + "]");
    if (i !== arr.length - 1) str = str.concat(", ");
  }
  return str.concat("]");
};

const getPossibleMoves = function (from) {
  if (
    from.length !== 2 ||
    from[0] < 0 ||
    from[0] >= 8 ||
    from[1] < 0 ||
    from[1] >= 8
  )
    return;
  const moves = [];
  for (let x = -2; x <= 2; x++) {
    if (x === 0) continue; // edge case
    for (
      let y = Math.abs(x) === 2 ? -1 : -2; // if x even y is odd
      y <= (Math.abs(x) === 2 ? 1 : 4); // bounds for y depending on x
      y += Math.abs(x) === 2 ? 2 : 4 // increment y by 2 if x is even or by 4 if x is odd
    ) {
      if (y === 0) continue; // just in case
      // check for bound
      if (
        from[0] + x >= 0 &&
        from[0] + x < 8 &&
        from[1] + y >= 0 &&
        from[1] + y < 8
      )
        moves.push([from[0] + x, from[1] + y]);
    }
  }
  return moves;
};

// const knightMoves = function (from, to, path = [from]) {
//   // exit invalid input
//   if (
//     from.length !== 2 ||
//     to.length !== 2 ||
//     from[0] < 0 ||
//     from[0] >= 8 ||
//     from[1] < 0 ||
//     from[1] >= 8 ||
//     to[0] < 0 ||
//     to[0] >= 8 ||
//     to[1] < 0 ||
//     to[1] >= 8
//   )
//     return;
//   // base case: reached the goal
//   if (from[0] === to[0] && from[1] === to[1]) return path;
//   const possibleMoves = getPossibleMoves(from);
//   console.log("pos moves", possibleMoves);
//   let thisPath = [];
//   let bestPath = null;
//   possibleMoves.forEach((move) => {
//     if (!isVisited(path, move[0], move[1])) {
//       // mutatin (push & pop) modifies original array shared across recursive calls
//       path.push(move);
//       // knight can move from any point ot any other in 6 or less steps. Hence,
//       // No need to check further if the path.length >= 6
//       //  FORGOT TO ACCOUNT THAT FIRST MOVE IS OUR FROM POSITION! MUST BE >= 7
//       if (path.length >= 6) {
//         // if we would reach the goal with our 6th move
//         if (
//           path[path.length - 1][0] === to[0] &&
//           path[path.length - 1][1] === to[1]
//         )
//           return path;
//         // if not
//         path.pop();
//         return null; // ONLY EXITS .FOREACH(), NOT KNIGHTMOVES()!
//       }
//       thisPath = knightMoves(move, to, path);
//       if (thisPath && (!bestPath || thisPath.length < bestPath.length))
//         bestPath = thisPath;
//     } else console.log("ALREADY VISITED [" + move + "]");
//   });
//   return bestPath;
// };

const knightMoves = function (from, to, path = [from]) {
  // exit invalid input
  if (
    from.length !== 2 ||
    to.length !== 2 ||
    from[0] < 0 ||
    from[0] >= 8 ||
    from[1] < 0 ||
    from[1] >= 8 ||
    to[0] < 0 ||
    to[0] >= 8 ||
    to[1] < 0 ||
    to[1] >= 8
  )
    return null;

  // base case: reached the goal
  if (from[0] === to[0] && from[1] === to[1]) return path;

  const possibleMoves = getPossibleMoves(from);
  let bestPath = null;
  for (const move of possibleMoves) {
    if (!isVisited(path, move[0], move[1])) {
      const newPath = [...path, move];
      // Check if this move reaches the target
      if (move[0] === to[0] && move[1] === to[1]) {
        if (!bestPath || newPath.length < bestPath.length) {
          bestPath = newPath;
        }
        continue; // No need to recurse further
      }
      // Limit search depth (6 moves total = 7 positions including start)
      if (newPath.length >= 7) continue;
      const resultPath = knightMoves(move, to, newPath);
      if (resultPath && (!bestPath || resultPath.length < bestPath.length)) {
        bestPath = resultPath;
      }
    }
  }

  return bestPath;
};

const isVisited = function (path, x, y) {
  // base case: empty => not visited
  if (!path || path.length === 0) return false;
  // get last position from the path
  let lastX = path[path.length - 1][0];
  let lastY = path[path.length - 1][1];
  if (lastX === x && lastY === y) return true;
  // recursively checking the rest of the path
  return isVisited(path.slice(0, path.length - 1), x, y);
};

const from = [0, 0];
const to = [2, 1];
// console.log(printArray(getPossibleMoves(from)));
const bestPath = knightMoves(from, to);
console.log(printArray(bestPath));
