// A phone shows only a part of the maze. This keeps the player in the middle of it.
import { keyCode } from './mlx.js';

const stage = document.querySelector('#stage');
const view = document.querySelector('#view');
const canvas = view.querySelector('canvas');
const ways = {};
let columns, x, y, way;

for (const name of ['ArrowLeft', 'a']) ways[keyCode(name)] = [-1, 0];
for (const name of ['ArrowRight', 'd']) ways[keyCode(name)] = [1, 0];
for (const name of ['ArrowUp', 'w']) ways[keyCode(name)] = [0, -1];
for (const name of ['ArrowDown', 's']) ways[keyCode(name)] = [0, 1];

function follow() {
  const tile = canvas.clientWidth / columns;
  const before = room => Math.floor(room / tile / 2 + .01);
  view.scrollTo((x - before(view.clientWidth)) * tile, (y - before(view.clientHeight)) * tile);
}

stage.addEventListener('map', event => {
  const rows = event.detail.trim().split('\n');
  columns = rows[0].length;
  y = rows.findIndex(row => row.includes('P'));
  x = rows[y].indexOf('P');
  document.documentElement.style.setProperty('--rows', rows.length);
  follow();
});

// The game only prints a line when the player really moved, not in front of a wall.
stage.addEventListener('key', event => { way = ways[event.detail]; });
stage.addEventListener('said', event => {
  if (!way || !/Mouvement : \d+\n$/.test(event.detail)) return;
  x += way[0];
  y += way[1];
  follow();
});

addEventListener('resize', follow);
