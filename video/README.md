# 短视频素材（样片阶段）

这个分支只放短视频的源素材，不合并进 main，所以不会触发网站构建。

- `characters/`：定稿的人物设定图（lina.png、liming.png、wanglaoshi.png）
- `scenes/`：每集的场景图，按 `集数-序号.png` 命名，例如 `e01-03.png`
- `audio/`：生成的配音
- `character-sheet-prompts.md`：人物设定图和场景提示词

上传方法：在 GitHub 网页打开对应文件夹，点 “Add file → Upload files”，拖入图片，提交到本分支即可。

成片视频不放 GitHub（单文件上限 100 MB），放 Cloudflare R2。
