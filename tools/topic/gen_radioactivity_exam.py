# Kept so old instructions still work: the generator for every topic is now tools/topic/gen_exam.py.
# Build: python3 tools/topic/gen_radioactivity_exam.py -> mockups/lightkeeper/topic/radioactivity-exam.js
import os, subprocess, sys
here = os.path.dirname(os.path.abspath(__file__))
sys.exit(subprocess.call([sys.executable, os.path.join(here, "gen_exam.py"), "radioactivity"]))
