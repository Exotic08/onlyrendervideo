"""Run from the copied kit. Create an isolated Python environment and install pinned Node dependencies."""
import os,sys,subprocess as sp,shutil
from pathlib import Path
K=Path(__file__).resolve().parent
os.chdir(K)
if sys.version_info<(3,10):raise SystemExit('Cần Python 3.10 trở lên.')
for x in ['node','npm','ffmpeg','ffprobe']:
    if not shutil.which(x):raise SystemExit('Chưa có '+x)
if int(sp.check_output(['node','-p','process.versions.node.split(".")[0]']))<20:raise SystemExit('Cần Node.js 20 trở lên')
py=K/'.venv/bin/python'
if not py.exists():sp.run([sys.executable,'-m','venv','.venv'],check=True)
for cmd in ([py,'-m','pip','install','-r','requirements.txt'],['npm','ci','--ignore-scripts','--no-audit','--no-fund'],[py,'studio.py','doctor']):
    sp.run(cmd,check=True)
