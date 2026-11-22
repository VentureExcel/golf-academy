# 高尔夫学堂 · 交接说明（新会话先读这个）

线上：https://liugavin18-lgtm.github.io/golf-academy/　仓库：`liugavin18-lgtm/golf-academy`（公开，GitHub Pages，发布目录 `docs/`）

## 1. 一句话
给零基础学员的高尔夫学习站（中文）：94 节课 + 语音讲解 + 常见问答 + 术语表 + 全站搜索 + 记分计算器 + 3D 动作演示。
登录与进度走 Supabase（项目 ref `terdvoufgjxokhkkfeek`，网址 `https://terdvoufgjxokhkkfeek.supabase.co`）。**前端只用 `docs/config.js` 里公开的 anon key；绝对不要使用、读取或保存 `service_role` 密钥。** 学员由自己注册，没有管理员；要看学员名单只能在 Supabase 控制台。

## 2. 目录
- `docs/` 网站（发布内容）：`index.html`、`app.js`（单页应用）、`golf3d.js`（3D 引擎）、`three.min.js`、`supabase.js`（自带，不依赖海外 CDN）、`data.js`（由构建生成）、`audio/*.m4a`、`style.css`、`config.js`
- 课程内容（Python）：`curriculum_a/b/c.py`（原 52 节）、`curriculum_d1/d2.py`（新增 42 节，含程序计算的记分示例）、`curriculum.py`（拼装）、`content.py`（辅助）
- `glossary.py`（119 条名词）、`faq.py`（86 条问答）、`videos.py`（视频清单，**页面上已关闭**）、`animations.py`（旧 2D 动图）
- `narration.py` / `narration2.py`：每节课的语音讲稿；`make_audio.py`：用本机 F5「晓晓」合成（需要本机 `~/tts`，免费离线）
- `build.py`：生成 `docs/data.js` 并给 `index.html` 的脚本加版本号（防缓存）
- `tools/motion_check.py`：**3D 动作量化校准工具**（见第 4 节）；`tools/ingest_swing.py`：把真实挥杆视频整理成分解图（未使用）
- `_local/`：本机私有备份（已 `.gitignore`，不在仓库里；新会话拿不到，也不需要）

## 3. 构建与发布
```bash
python3 build.py                      # 改了课程/语音/3D 之后都要跑
git add -A && git commit -m "..." && git push origin main
# Pages 约 1 分钟生效：轮询 https://liugavin18-lgtm.github.io/golf-academy/index.html 里是否出现新的 app.js?v=xxxx
```
改语音：`python3 make_audio.py <课程id>`（只重做指定的，约 40 秒/节；不带参数只补缺的）。
验证线上请用内置浏览器打开页面后用 `javascript_tool` 取数；本机 `localhost` 在内置浏览器里打不开。

## 4. 3D 引擎（`docs/golf3d.js`）
- 坐标：球在原点；目标方向 +x；球手面向 +z；y 向上。右手持杆者。
- 球杆沿“挥杆平面”转动，用一个角 α 表示（0=准备；90=杆身平行且杆头在手后；约 180=杆近竖直；约 266=杆顶且指向目标；负值=击球后）。
- 动作 = 关键帧数组（`MOTIONS.<名>.keys`），字段：`t`（0–1，总长 `dur` 秒）、`sh`（骨盆平移）、`hipT`/`shT`（髋/肩转，上杆为正）、`tilt`（前倾）、`sb`（侧弯）、`hl/hu/hf`（双手相对准备姿势的偏移）、`a`（α）、`wt`（前脚重心 0–1）。插值用单调三次（PCHIP），不会过冲。
- `solve(t)`：由关键帧算全身姿势；手臂/腿用两段 IK；击球时刻用一个平滑小偏移（`impErr`）让杆头正好经过球（不要把杆头“钉”在球上，那会造成击球处停顿）。
- **手臂长度含手掌**：`BODY.upper=0.31, fore=0.38`（握杆点在手掌中心，不是手腕）。曾因为臂太短够不着球而一路用错误办法凑。
- 精修版（外观、辅助线、数据面板）只开在 `swing-basic`：`GolfViewer.mount(el, key, {polish:true})`；其它课程还是基础版。
- 播放：1 倍速 = 真实时间。
- **VRM 皮肤**：`docs/vrm.js`（@pixiv/three-vrm 3.4.5 + three r158 GLTFLoader + meshopt 解码器，esbuild 打包，复用全局 THREE）+ `docs/models/coach.vrm`（gavin 原创，1.45MB，压缩管线见 `_local/vrmbuild/`）。加载失败或 8 秒超时自动回退程序人偶。重定向在 `golf3d.js` 的 `_vrmPose`：solve() 完全不动，每帧按关节位置 aim 驱动 VRM 骨骼；VRM 身体比人偶矮、手臂短，骨盆向球侧偏移 `VRM_CONF.dz`、手臂骨皮肤侧拉长 `armK`（左 1.12 右 1.28，手骨反向缩放）让手够到杆；骨盆带 65% 前倾（屈髋）使几何前倾≈solve 的 tilt；杆柄锚点始终跟 VRM 左腕走、杆头位置仍由 solve 决定（击球过球不变）。换模型需重调 `VRM_CONF`（scale/dy/dz/stanceK/armK）。`mount(el,key,{vrm:false})` 可关闭。皮肤姿态量化：`python3 tools/vrm_pose_check.py`（方法与数据见 `_local/KIMI_REPORT_vrm_pose.md`）。

### 校准工具（每次改完动作都跑）
```bash
python3 tools/motion_check.py metrics putt     # 节奏、发力顺序、击球接触、头位置、各位置杆身/手臂仰角
python3 tools/motion_check.py frames putt dtl  # 每个关键位置渲染成图 → tools/out/putt_dtl.jpg（视角 face|dtl|top）
python3 tools/vrm_pose_check.py                # VRM 皮肤姿态量化：全部（swing P1/P4/P7/P10 + putt 准备/击球）
python3 tools/vrm_pose_check.py swing          # 只测一个动作；只读不改代码
```
需要本机 Google Chrome；`frames` 还需要 Pillow。`frames` 截图为跳帧渲染：截图前已做弹簧骨 reset + 1 秒预热，头发/衣服是稳定状态（2026-11 修过“跳帧截图头发外翘”，真实播放本无此问题）。

## 5. “标准动作”工作流（用户明确要求：标准动作由你负责找到并做出来）
对每个动作：① 用 WebSearch 查标准（时间、节奏、角度、重心、位置定义），记下出处；② 把关键帧按**真实秒数**重建；③ 用 `motion_check.py metrics` 量化对照；④ `frames` 看图；⑤ 改课文，课文里加 `<details class="src">` 折叠框写“有出处的数据”和“只有教练共识、没找到量化文献的数据”，**不要假装都有出处**；⑥ 改语音讲稿并重新合成；⑦ `build.py`、推送、在线上验证。
范例见 `curriculum_a.py` 里 `swing-basic`。

## 6. 现状
**完成（标准化，已发布）：**
- 完整挥杆 `swing` = 标准 P1–P10，上杆 0.78 s : 下杆 0.26 s = 3.00:1；骨盆 0.94 s → 胸廓 1.01 s → 球杆 1.06 s；杆顶肩转 95°/髋转 45°；重心杆顶 30%/击球 78% 前脚；击球杆头偏差 0.0000 m；头在球后 4 cm 内、高度基本不变。
- `putt`（肩摆钟摆）：后摆 0.60 s : 前摆 0.30 s = 2:1，总时长 1.3 s，已标准化并发布。
- `chip`（切杆）：2:1（0.66 s : 0.33 s），总时长 1.5 s，已标准化并发布。
- `pitch`（高抛球 9 点钟）：2:1（0.72 s : 0.36 s），总时长 1.8 s，已标准化并发布。
- **VRM 皮肤已接入**（见第 4 节），皮肤姿态已用 `tools/vrm_pose_check.py` 量化：几何前倾 30–40°、膝弯 15–25°、左腕到握点 0 cm，均达标；脚距因 Q 版比例（骨盆窄）只能视觉达标，量不出 solve 的站宽。
**未标准化（现在是旧版、凭估计做的）：**
- `driver`：由 `swing` 派生，只改了前倾/球位，没有单独查标准。
**还没有 3D：** 沙坑、低飞球/逆风、混合杆/球道木、倾斜球位（4 种）、左曲/右曲球路、站姿/瞄准/球位、握杆（需要手部模型，最难）。

## 7. 已踩过的坑（别再犯）
1. **AI 生成人物图那条路已废弃**：本机 SDXL+深度图+换脸，生成的教练图手/杆/衣着常出错（甚至肤色短裤），全部作废，没有发布。不要再走。
2. 限制手臂范围时曾写错一行（先 `hand.copy(Lsh)` 再用 `hand.clone().sub(Lsh)` 取方向，方向变零），手被放到了肩膀上。取方向要在复制之前。
3. 之前把“够不到”时往上拽肩膀，导致头在上杆中升高 10 cm。
4. Catmull-Rom 插值会让速度出现波动，已换 PCHIP。
5. 视频（YouTube）在国内不可用，用户说“暂时不做视频，以后再做”：页面上已用 `SHOW_VIDEOS=false` 关闭（`docs/app.js` 顶部），数据仍在 `videos.py`。**不要擅自重新开启或开始视频方案。**
6. 动态加载的脚本要带版本号（`app.js` 里的 `VER`），否则用户浏览器会缓存旧版。

## 8. 用户偏好
- 全程中文；对结论要诚实：量出来的、查到的、凭经验的要分开说。
- 3D 路线已定（用户说“用 3D 吧”）；不要图片/视频方案。
- 动作要“标准”：不是好看就行，要对照出处。
- 公开发布前确认（仓库是公开的）；不要提交密钥或个人信息。
- 额度敏感：按动作开新会话、小步提交，少做无用的探索。

## 9. 下一个建议
推杆/切杆/高抛球标准化已完成（见第 6 节）。下一步建议：
- `driver` 单独标准化（现在是 `swing` 派生的旧版，没有单独查标准；同样走第 5 节工作流：查出处 → 重建关键帧 → `motion_check.py` 量化 → 课文与语音 → 发布验证）。
- 还没有 3D 的动作：短杆细分、沙坑、低飞球/逆风、混合杆/球道木、倾斜球位、球路控制、站姿/瞄准/球位、握杆（需要手部模型，最难）。
