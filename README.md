# so_long

A small maze game in C. Eat every cherry, then find the door.

![Pac-Man clears a map that spells 1337 42](docs/play.gif)

**[Play it in your browser](https://xxxxxxxxxx8.github.io/1337-so_long/)**, on a computer or a phone.

## Build it on Linux

```bash
sudo apt install gcc make git libx11-dev libxext-dev
git clone https://github.com/xxxxxxxxxx8/1337-so_long.git
cd 1337-so_long
make
./so_long maps/map1337.ber
```

The first `make` also downloads [MiniLibX](https://github.com/42paris/minilibx-linux), the small window library used at 42.

Move with the arrow keys or <kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd>. <kbd>Esc</kbd> closes the game. Your moves are counted in the terminal, so try to beat your own score.

## Draw your own map

A map is a text file that ends in `.ber`:

```
11111111
1P0C00E1
11111111
```

| Letter | Meaning |
|---|---|
| `1` | Wall |
| `0` | Floor |
| `P` | Where you start |
| `C` | Cherry |
| `E` | Door |

Before the window opens, the game checks that the map is a rectangle, that walls close it, and that it has one start, one door and at least one cherry. It then walks through a copy of the map to make sure you can reach everything. A map you cannot win is refused.

Do not leave an empty line at the end of the file.

## Where things are

| File | What it does |
|---|---|
| `start/read_map.c` | Reads the map, one line at a time |
| `start/check_path.c` | Makes sure the map can be won |
| `start/player_mov.c` | Moves the player and counts |
| `start/render_map.c` | Draws the tiles |
| `libft/` | My own small C library, used everywhere here |
| `web/` | The browser version |

## The browser version

The game itself is not rewritten. `web/` contains a second MiniLibX: `mlx_web.c` keeps the images, and `mlx.js` puts them on a canvas. Zig compiles the rest to WebAssembly.

```bash
pip install ziglang
web/build.sh
python3 -m http.server --directory site
```

## Good reading

- [MiniLibX guide](https://harm-smits.github.io/42docs/libs/minilibx)
- [Flood fill](https://en.wikipedia.org/wiki/Flood_fill), the idea behind the map check
- [XPM](https://en.wikipedia.org/wiki/X_PixMap), the picture format of the tiles, which is itself C code

Made at [1337](https://1337.ma), the 42 school in Morocco.
