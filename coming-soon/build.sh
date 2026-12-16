#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
mkdir -p out
zip -qj -FS out/shahebbz-coming-soon.zip coming-soon/index.html src/assets/hero-port.jpg src/assets/logo/shaheb-bazaar_full.svg src/assets/logo/shaheb-bazaar_mark.svg
unzip -tq out/shahebbz-coming-soon.zip
