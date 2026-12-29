# 图匠 PixBatch v2.1 演示视频

真实操作录屏（无配音、无合成假 UI、无造假数据），素材为
`product/test/fixtures/small/`（`photo-a.jpg`、`pic-c.png`、`sub/photo-b.jpg`，共 3 张）。

## 产物

| 文件 | 规格 | 体积 |
|---|---|---:|
| `pixbatch-demo-v2.1.webm` | VP9，1440×900，25 fps，无音轨，26.72 s | 约 0.49 MB（< 4 MB） |
| `pixbatch-demo-v2.1.mp4` | H.264/yuv420p/faststart，1440×900，25 fps，无音轨，29.00 s | 约 0.85 MB（< 5 MB） |
| `poster.jpg` | 1280×800，完成态真实界面截图 | 约 115 KB（< 200 KB） |

时长均在要求的 25–35 s 区间。MP4 比 WebM 长约 2.3 s，是录屏末尾静态帧在
H.264 恒定帧率封装下的保留时长，画面始终为产品界面（无黑帧）。

## 重新生成

```bash
cd v2/site/tools
python3 make_demo_video.py            # 重新录制 + 烧字幕 + 转码 + poster
python3 make_demo_video.py --encode-only   # 不重录，复用 /tmp 原始 webm 与时间轴
```

脚本只写 `v2/site/assets/video/` 与 `/tmp/pixbatch-demo/`；Chromium 路径可用
`CHROME_BIN=/path/to/chromium` 覆盖（默认 `/usr/local/bin/chromium`）。

## 字幕（烧录在画面底部安全区）

字幕为半透明黑底白字，主界面 y≈760、对比弹窗 y≈650（位于滑块上方），
不遮挡「开始处理 / 打包下载 ZIP / 对比滑块」等控件。相邻字幕使用半开时间窗，
不会在切换帧同时出现。

| # | 文案 | 本次时间窗（s） |
|---|---|---|
| ① | 选择文件夹或拖入，整目录递归导入 | 2.16–5.95 |
| ② | 选择预设：多平台套图（4 规格） | 5.95–10.94 |
| ③ | 开始处理：主输出 + 淘宝/京东/抖音/亚马逊规格 | 10.94–17.21 |
| ④ | 拖动滑块，对比主输出前后效果 | 17.21–21.04 |
| ⑤ | 一键打包：ZIP 按规格分文件夹 | 21.04 至结尾 |

时间轴由录制脚本按真实操作的 `time.monotonic()` 写入
`/tmp/pixbatch-demo/cues.json`；若重新录制后节奏变化，以该文件为准。

## ffmpeg 转码命令

脚本自动生成完整 `drawtext` 滤镜（每条字幕一个 `drawtext`，中文字体
`Noto Sans CJK SC`，文案通过 `textfile` 传入以避免转义问题）。等价的转封装/压缩命令：

```bash
# 原始录屏（Playwright 输出，VP9）→ 最终 WebM
ffmpeg -y -i /tmp/pixbatch-demo/raw.webm \
  -an -c:v libvpx-vp9 -b:v 0 -crf 33 -deadline good -cpu-used 5 \
  -row-mt 1 -pix_fmt yuv420p \
  pixbatch-demo-v2.1.webm

# 原始录屏 → 兼容 Safari/移动端的 MP4
ffmpeg -y -i /tmp/pixbatch-demo/raw.webm \
  -an -c:v libx264 -preset medium -crf 22 \
  -pix_fmt yuv420p -movflags +faststart \
  pixbatch-demo-v2.1.mp4

# 完成态 PNG 截图 → poster JPG
ffmpeg -y -i /tmp/pixbatch-demo/poster-raw.png \
  -vf "scale=1280:800:flags=lanczos" -q:v 4 poster.jpg
```

单条字幕的滤镜形态（时间窗为半开区间，末条用 `gte` 持续到结尾）：

```text
drawtext=font='Noto Sans CJK SC':textfile=/tmp/pixbatch-demo/cue0.txt:
fontsize=28:fontcolor=white:box=1:boxcolor=black@0.58:boxborderw=13:
x=(w-text_w)/2:y=760:
enable='gte(t\,2.16)*lt(t\,5.95)'
```

对比弹窗内的第 4 条使用 `y=650`，其余使用 `y=760`。

抽帧验收（每个成片各 4 帧以上）：

```bash
for t in 4.2 8.0 15.8 23.0; do
  ffmpeg -y -ss "$t" -i pixbatch-demo-v2.1.mp4 \
    -frames:v 1 -q:v 3 "/tmp/pixbatch-demo/mp4-$t.jpg"
done
for t in 4.2 8.0 15.8 23.0; do
  ffmpeg -y -ss "$t" -i pixbatch-demo-v2.1.webm \
    -frames:v 1 -q:v 3 "/tmp/pixbatch-demo/webm-$t.jpg"
done
```

## 环境备注

- Playwright Python 1.66 录屏需要 `ffmpeg-1013`；本机预装的是
  `ffmpeg-1011`，且 `/opt` 只读。脚本会把系统 `/usr/bin/ffmpeg`（4.4，
  支持全部录屏参数）作为后端，在 `/tmp/pixbatch-pw-browsers/ffmpeg-1013/`
  生成兼容包装器，并设置 `PLAYWRIGHT_BROWSERS_PATH`。
- Playwright 的 `FileChooser.set_files()` 不接受目录；对带 `webkitdirectory`
  的 `#folderInput` 直接 `set_input_files(目录)` 即可递归导入（等价系统选文件夹）。
- 录制中真实触发了 ZIP 下载（约 810 KB，15 个条目：3 个主输出 + 12 个规格图），
  下载文件保存在 `/tmp/pixbatch-demo/suite-download.zip`，未写入站点目录。
