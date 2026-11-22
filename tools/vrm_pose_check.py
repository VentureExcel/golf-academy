#!/usr/bin/env python3
"""VRM 皮肤姿态量化工具（无头 Chrome 读 VRM 骨骼世界坐标，与 solve() 目标对比）。
用法：
  python3 tools/vrm_pose_check.py            # 全部：swing P1/P4/P7/P10 + putt 准备/击球
  python3 tools/vrm_pose_check.py swing      # 只测一个动作
依赖：macOS 的 Google Chrome。只读工具，不改任何代码。"""
import json, math, re, subprocess, sys, tempfile, os
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent; DOCS = ROOT / "docs"
CH = os.environ.get("CHROME", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome")
GL = ["--headless=new", "--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--hide-scrollbars", "--allow-file-access-from-files"]
HEAD = f'<!doctype html><meta charset=utf-8><pre id=o></pre><div id=h style="width:700px"></div><script src="file://{DOCS}/three.min.js"></script><script src="file://{DOCS}/golf3d.js"></script>'

FRAMES = {  # (t, 标签)
    "swing": [(0.0, "P1 准备"), (0.4875, "P4 杆顶"), (0.65, "P7 击球"), (0.9125, "P10 收杆")],
    "putt": [(0.0, "准备"), (0.6923, "击球")],
}

JS = """
const KEY=%KEY%,TS=%TS%;
const v=GolfViewer.mount(document.getElementById('h'),KEY,{polish:false});v.playing=false;
const iv=setInterval(()=>{if(v.vrmState&&v.vrmState!=='loading'){clearInterval(iv);go();}},100);
function go(){
  const out={key:KEY,vrm:v.vrmState,why:v.vrmWhy||'',frames:[]};
  if(v.vrmState==='ready'){
    const R=v._vrmR,V3=THREE.Vector3,sv=o=>[o.x,o.y,o.z].map(x=>+x.toFixed(4));
    out.rest={};for(const k of Object.keys(R))if(R[k])out.rest[k]=sv(R[k].wp);
    out.lens={};for(const k of ['lUa','lLa','rUa','rLa','lUl','lLl','rUl','rLl'])if(R[k]&&R[k].len!=null)out.lens[k]=+R[k].len.toFixed(4);
    for(const [t,L] of TS){
      v.setT(t);v.setT(t);
      const s=v.solve(t),P={};
      for(const k of Object.keys(R))if(R[k])P[k]=sv(R[k].b.getWorldPosition(new V3()));
      const hc=s.N.clone().add(s.spineUp.clone().multiplyScalar(0.21)).add(new V3(0,0,0.03));
      const gt=v._gripTop||s.hand, gd=v._gripDir||s.d;
      out.frames.push({t,L,P,solve:{hand:sv(gt),handR:sv(gt.clone().add(gd.clone().multiplyScalar(0.09))),handS:sv(s.hand),handRS:sv(s.handR),Lsh:sv(s.Lsh),Rsh:sv(s.Rsh),
        aLm:sv(s.aL.mid),aLe:sv(s.aL.end),aRm:sv(s.aR.mid),aRe:sv(s.aR.end),
        Lhip:sv(s.Lhip),Rhip:sv(s.Rhip),lgLm:sv(s.lg.L.mid),lgLe:sv(s.lg.L.end),lgRm:sv(s.lg.R.mid),lgRe:sv(s.lg.R.end),
        Pp:sv(s.P),N:sv(s.N),hc:sv(hc),d:sv(s.d),ankL:sv(v.ankL),ankRt:sv(s.ankRt)}});
    }
  }
  document.getElementById('o').textContent=JSON.stringify(out);
}
"""

def sub(a, b): return [a[i] - b[i] for i in range(3)]
def length(a): return math.sqrt(sum(x * x for x in a))
def dist(a, b): return length(sub(a, b))
def deg(x): return x * 180 / math.pi
def ang_between(a, b):  # 两向量夹角（度）
    la, lb = length(a), length(b)
    if la < 1e-9 or lb < 1e-9: return 0.0
    return deg(math.acos(max(-1, min(1, sum(a[i] * b[i] for i in range(3)) / (la * lb)))))

def measure(key):
    ts = FRAMES[key]
    f = Path(tempfile.mkdtemp()) / "p.html"
    f.write_text(HEAD + "<script>" + JS.replace("%KEY%", json.dumps(key)).replace("%TS%", json.dumps(ts)) + "</script>")
    d = None
    for _ in range(6):
        out = subprocess.run([CH, *GL, "--virtual-time-budget=30000", "--dump-dom", f"file://{f}"], capture_output=True, text=True).stdout
        m = re.search(r'<pre id="o">(.*?)</pre>', out, re.S)
        if m:
            d = json.loads(m.group(1).replace("&quot;", '"'))
            if d.get("vrm") == "ready": break
    if not d: sys.exit("没有取到结果（Chrome 未运行或脚本报错）")
    if d.get("vrm") != "ready": sys.exit(f"VRM 皮肤未就绪（{d.get('vrm')} {d.get('why')}），无法量皮肤姿态")
    return d

def report(key, d):
    R = 180 / math.pi
    rest = d.get("rest", {})
    if rest:
        print(f"  rest：肩(上臂根)宽 {dist(rest['lUa'], rest['rUa'])*100:.1f}cm｜髋宽 {dist(rest['lUl'], rest['rUl'])*100:.1f}cm｜头高 {rest['head'][1]:.2f}m｜髋高 {rest['hips'][1]:.2f}m")
    print(f"\n===== {key} =====（VRM 骨长：上臂 {d['lens']['lUa']:.3f} 前臂 {d['lens']['lLa']:.3f} 大腿 {d['lens']['lUl']:.3f} 小腿 {d['lens']['lLl']:.3f} m）")
    for fr in d["frames"]:
        P, s = fr["P"], fr["solve"]
        shL = P["lUa"]; shR = P["rUa"]  # 肩宽用量上臂骨根部（VRoid 的 shoulder 骨太靠颈，间距失真）
        footGapX = abs(P["lFt"][0] - P["rFt"][0]); footGap = math.hypot(P["lFt"][0] - P["rFt"][0], P["lFt"][2] - P["rFt"][2])
        shGap = dist(shL, shR)
        tilt = ang_between(sub(P["neck"], P["hips"]), [0, 1, 0])
        segs = [a for a in ["spine", "chest", "upperChest", "neck"] if a in P]
        segTilt = "  ".join(f"{a}→{b} {ang_between(sub(P[b], P[a]), [0, 1, 0]):.0f}°" for a, b in zip(["hips"] + segs, segs))
        bendL = 180 - ang_between(sub(P["lUl"], P["lLl"]), sub(P["lFt"], P["lLl"]))
        bendR = 180 - ang_between(sub(P["rUl"], P["rLl"]), sub(P["rFt"], P["rLl"]))
        gL, gR = dist(P["lHa"], s["hand"]), dist(P["rHa"], s["handR"])
        armLLen = d["lens"]["lUa"] + d["lens"]["lLa"]; armRLen = d["lens"]["rUa"] + d["lens"]["rLa"]
        swL, swR = dist(P["lUa"], P["lHa"]), dist(P["rUa"], P["rHa"])
        armL = sub(P["lHa"], P["lUa"]); elevL = deg(math.asin(armL[1] / max(length(armL), 1e-9)))
        armS = sub(s["handS"], s["Lsh"]); elevS = deg(math.asin(armS[1] / max(length(armS), 1e-9)))
        delta = sub(P["hips"], s["Pp"])  # 皮肤整体平移（dz/dy/scale 造成），偏差同时给出“去平移”值
        pairs = [("肩L", P["lUa"], s["Lsh"]), ("肘L", P["lLa"], s["aLm"]), ("腕L", P["lHa"], s["handS"]),
                 ("肩R", P["rUa"], s["Rsh"]), ("肘R", P["rLa"], s["aRm"]), ("腕R", P["rHa"], s["handRS"]),
                 ("髋L", P["lUl"], s["Lhip"]), ("膝L", P["lLl"], s["lgLm"]), ("踝L", P["lFt"], s["lgLe"]),
                 ("髋R", P["rUl"], s["Rhip"]), ("膝R", P["rLl"], s["lgRm"]), ("踝R", P["rFt"], s["lgRe"])]
        print(f"\n--- {fr['L']} (t={fr['t']}) ---")
        print(f"脚距 x {footGapX*100:.1f}cm（水平 {footGap*100:.1f}）｜肩宽 {shGap*100:.1f}cm｜脚距/肩宽 {footGapX/shGap:.2f}")
        print(f"躯干前倾 {tilt:.1f}°（髋→颈 与竖直；分段 {segTilt}）｜膝弯 左 {bendL:.1f}° 右 {bendR:.1f}°")
        print(f"头 x {P['head'][0]:+.3f} y {P['head'][1]:.3f}（solve 头 x {s['hc'][0]:+.3f} y {s['hc'][1]:.3f}）")
        print(f"腕到握点：左 {gL*100:.2f}cm 右 {gR*100:.2f}cm｜肩→腕 左 {swL*100:.1f}/{armLLen*100:.1f}cm 伸展 {swL/armLLen*100:.0f}%｜右 {swR*100:.1f}/{armRLen*100:.1f}cm 伸展 {swR/armRLen*100:.0f}%")
        print(f"左臂仰角：VRM {elevL:.0f}° vs solve {elevS:.0f}°（差 {elevL-elevS:+.0f}°）｜骨盆平移 ({delta[0]:+.3f},{delta[1]:+.3f},{delta[2]:+.3f})")
        print("关节偏差（VRM vs solve，cm：原始｜去骨盆平移）：" + "  ".join(
            f"{n} {dist(a,b)*100:.1f}|{dist(sub(a, delta), b)*100:.1f}" for n, a, b in pairs))

def main():
    keys = [sys.argv[1]] if len(sys.argv) > 1 else ["swing", "putt"]
    for k in keys:
        if k not in FRAMES: sys.exit(f"未知动作 {k}（支持：{'/'.join(FRAMES)}）")
        report(k, measure(k))

if __name__ == "__main__":
    main()
