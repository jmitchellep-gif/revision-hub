#!/bin/sh
# Rebuild index.html and galaxy.html from the parts. Run from this folder.
set -e
cat a_head.html b_body.html c_app.js d_demo.js > ../index-v1.html
cd galaxy && cat head.html main.js ship.js hangar.js launch.js realms.js tail.js > ../../galaxy.html
cd .. && cp tech.js ../tech.js
