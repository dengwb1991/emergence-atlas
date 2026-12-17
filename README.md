# 涌现图谱 · Emergence Atlas

收集 AI 文章、技术演讲和项目资料的个人静态博客。直接打开 index.html 即可阅读。使用原生 HTML、CSS、JavaScript 和本地 SVG，无需构建或安装依赖。

## 日常更新

修改 posts.js 后保存并刷新页面。仓库里的内容会随网站公开，收藏和主题偏好则仅存于访问者的当前浏览器。

- site.name 和 site.intro 控制站名和简介，site.featured 填入一到三个文章 id。同步更新 index.html 的标题和描述可改善分享预览。
- 只收录链接时，在 sources 中增加一条记录即可，资源库自动更新。每条记录包含名称、出处说明、完整的 HTTPS 链接。键名保持唯一。
- 写笔记时将以下对象复制到 posts 数组开头。date 是本站收录日期，文章按日期倒序排列。id 选用不重复的英文短名，发布后保持不变，避免影响旧链接和收藏。
- sections 中每一组的第一项是小标题，后面每一项是一个段落。refs 填写 sources 中的键名，原创文章可以用空数组。分类和阅读时间自动生成。

```js
{
  id: "my-first-note", date: "2026-12-17", category: "阅读笔记",
  title: "我的第一篇笔记", summary: "用一两句话写明值得收藏的原因。",
  art: "waves", color: "#b4eddb", refs: ["guide"],
  sections: [
    ["阅读背景", "第一段正文。", "第二段正文。"],
    ["动手验证", "记录验证方法与结果。"]
  ]
},
```

art 可以选用 blocks、waves、orbit、knot、focus、loop，或把自己的 SVG 放入 art 目录并填写不带扩展名的文件名。图标来自 Lucide，许可见 art/lucide-LICENSE.txt。

## 发布到 GitHub Pages

把本目录内容上传至仓库根目录，确保 index.html 位于最外层。在仓库 Settings → Pages 中选择 Deploy from a branch，选择网站所在分支及 / (root)，保存后等待部署。使用相对路径和 #read/文章id 链接，支持仓库子路径，不需要配置路由重写。后续将修改提交至同一分支即可更新。

本地可直接打开 index.html 或运行 `python3 -m http.server 8080 --bind 127.0.0.1` 预览。正式分享链接请在已部署的站点上复制。
