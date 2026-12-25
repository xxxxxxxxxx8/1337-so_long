#!/bin/sh
# Builds the browser version into site/. Needs zig, or: pip install ziglang
set -eu
cd "$(dirname "$0")/.."
zig=${ZIG:-$(command -v zig || echo "python3 -m ziglang")}

mkdir -p site
$zig cc -target wasm32-wasi -O2 -flto -s -w -fno-sanitize=undefined \
	-Dopen=web_open -Dread=web_read -Dclose=web_close \
	-Iweb/include/minilibx-linux -Iweb/include -Ilibft $(find start libft -name '*.c' ! -name '*_bonus.c') web/mlx_web.c -o site/so_long.wasm

cp -r textures maps web/index.html web/style.css web/play.js web/mlx.js web/silkscreen* site
rm site/maps/map.ber
cp web/preview.png site
cd site
printf '{"program": "so_long", "start": "maps/map1337.ber", "files": [%s]}\n' \
	"$(find textures maps -type f | sort | sed 's/.*/"&"/' | paste -sd,)" > files.json
echo "Done. Try it with: python3 -m http.server --directory site"
