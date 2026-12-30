// R2 视频使用对象名，站内视频使用相对路径。混剪单列在首页。
const mediaBase = "https://pub-a2c31ca4ebe84349af52b03974d64d69.r2.dev/";
const works = [
  {
    id: "nexa",
    title: "NEXA Canvas · 无限画布",
    groups: ["工具开发", "AI"],
    tags: ["Electron", "AI 创作工具"],
    description: "把角色参考图、场景和声音放进同一张画布，用节点串起素材与生成结果，逐镜调整人物造型和画面。",
    video: "assets/showcase/nexa.mp4",
    duration: "01:59",
    gallery: [["assets/showcase/director.png", "导演台界面"]]
  },
  {
    id: "hiyori",
    title: "小城慢慢 · 日和町",
    groups: ["独立游戏", "程序化"],
    tags: ["UE 5.9", "模拟经营原型"],
    description: "用程序搭建屋瓦、店招和电车线路。从一间小店开始，抽取建筑、规划街区。在观光模式中拖动时间轴，看日影移过街口，河岸两侧的窗灯逐一亮起。",
    cover: "corner",
    gallery: [["assets/showcase/evening.png", "沿河夜景"], ["assets/showcase/day.png", "日间街景"], ["assets/showcase/corner.png", "街角近景"]]
  },
  {
    id: "cloud",
    title: "入青云 · 影视特效",
    groups: ["影视特效"],
    tags: ["Houdini", "Pyro", "2025"],
    description: "参与电视剧《入青云》的特效制作，负责其中的龙卷风与法术效果。",
    video: "Ruqingyun.mp4",
    duration: "00:16"
  },
  {
    id: "fx",
    title: "特效作品合集",
    groups: ["影视特效", "实时渲染"],
    tags: ["实时特效", "离线渲染", "2026"],
    description: "从实时电光到影视镜头里的烟尘与火焰，收录实时和离线渲染的特效片段。",
    video: "特效.webm",
    duration: "01:39"
  },
  {
    id: "hbn",
    title: "HBN · 产品短片",
    groups: ["影视特效"],
    tags: ["Blender", "Houdini", "2025"],
    description: "全国大学生广告艺术大赛作品。用 Blender 和 Houdini 完成 HBN 洗护产品短片的全流程制作。",
    video: "大广赛成片2025.5.25.mp4",
    duration: "00:16"
  },
  {
    id: "foliage",
    title: "交互式植被系统",
    groups: ["实时渲染"],
    tags: ["Render Target", "植被交互", "2026"],
    description: "用渲染目标记录交互信息，让草丛随风摆动，在角色踩踏和物体碰撞时产生局部形变。",
    video: "interactive-vegetation.mp4",
    duration: "00:25"
  },
  {
    id: "west",
    title: "驾鹤西去 · 火焰与布料",
    groups: ["影视特效"],
    tags: ["Houdini", "Pyro", "Vellum", "2025"],
    description: "参与北京电影学院毕业作品《驾鹤西去》，制作火焰模拟与布料解算。",
    video: "gowest.mp4",
    duration: "01:01"
  },
  {
    id: "weave",
    title: "VEX 程序化插值",
    groups: ["程序化"],
    tags: ["Houdini", "HDA", "Unreal Engine", "2025"],
    description: "用 VEX 编写程序化插值逻辑，封装成 Houdini 数字资产，在虚幻引擎内调节参数、改变几何形态。",
    video: "Vex程序化插值导出hda到ue.webm",
    duration: "00:50"
  },
  {
    id: "destiny",
    title: "命运请等待 · 互动影游",
    groups: ["独立游戏"],
    tags: ["UE 5.3", "MyInteractGame", "PC"],
    description: "团队共 8 人，用一周完成互动影游原型。玩家通过选择改变好感度，走向四种不同结局。游戏内实现了模拟手机朋友圈和存读档功能。",
    video: "宣传视频.mp4",
    duration: "01:24",
    gallery: [["assets/images/projects/MyInteractGame/Img1.png", "界面展示"], ["assets/images/projects/MyInteractGame/Img2.png", "画面展示"], ["assets/images/projects/MyInteractGame/Img3.png", "场景展示"], ["assets/images/projects/MyInteractGame/Img5.png", "交互细节"]]
  },
  {
    id: "fields",
    title: "全局物理场",
    groups: ["实时渲染"],
    tags: ["Niagara", "Groom", "2026"],
    description: "让骨骼网格、蓝图对象、动画、Niagara 粒子和 Groom 毛发响应同一个实时物理场。",
    video: "Physics.mp4",
    duration: "00:35"
  },
  {
    id: "retarget",
    title: "程序化动画重定向",
    groups: ["程序化"],
    tags: ["Houdini", "动画", "2026"],
    description: "将动画迁移到原本没有骨骼的模型。画面右侧是原动画资产，左侧是重定向后的结果。",
    video: "retarget.mp4",
    duration: "00:05"
  },
  {
    id: "turntable",
    title: "Blender 批量渲染插件",
    groups: ["工具开发", "AI"],
    tags: ["Blender", "Cycles", "2026"],
    description: "面向 AI 3D 资产验收，批量将 FBX 模型渲染成四视图、多角度组合图和环绕视频，方便美术在资产表格里直接核对。",
    video: "Blender渲染插件.mp4",
    duration: "00:24"
  },
  {
    id: "spheres",
    title: "互动小绿球",
    groups: ["实时渲染"],
    tags: ["SDF", "贝塞尔曲线", "2026"],
    description: "结合有向距离场和贝塞尔曲线，控制小球阵列与移动光源之间的交互。",
    video: "互动小绿球.webm",
    duration: "00:30"
  },
  {
    id: "textures",
    title: "贴图检查工具",
    groups: ["工具开发"],
    tags: ["Unreal Engine", "贴图优化", "2026"],
    description: "检查资产和关卡中各个 Actor 使用的材质与贴图，定位并优化贴图资源。",
    video: "贴图检查工具剪辑.webm",
    duration: "01:03"
  },
  {
    id: "city",
    title: "Python 程序化城市",
    groups: ["程序化"],
    tags: ["Python", "Houdini", "2026"],
    description: "用 Python 生成城市布局，控制建筑的分布与排列，快速搭建不同密度的街区。",
    video: "Python城市.webm",
    duration: "02:06"
  },
  {
    id: "materials",
    title: "材质批处理工具",
    groups: ["工具开发", "AI"],
    tags: ["Unreal Engine", "AI", "2026"],
    description: "用 AI 整理材质命名，批量导入后自动创建材质实例，关联母材质与贴图，并处理贴图格式和压缩。",
    video: "材质批处理工具剪辑.mp4",
    duration: "01:02"
  },
  {
    id: "manga",
    title: "AI 漫画生成器",
    groups: ["工具开发", "AI"],
    tags: ["AI", "漫画创作", "2026"],
    description: "从故事文本生成角色参考和漫画画面，支持针对不满意的画面反复调整。",
    video: "Ai漫画生成器.webm",
    duration: "01:12"
  },
  {
    id: "campus",
    title: "校园一站式服务",
    groups: ["工具开发", "AI"],
    tags: ["Pixso", "微信小程序", "开发中"],
    description: "使用 Pixso 与 AI 辅助开发工具设计的校园服务小程序。提供外卖快递代拿、校园圈、组讯发布、闲置交易、兴趣交友与失物招领等服务。",
    cover: "campus"
  },
  {
    id: "reel",
    title: "技术美术作品混剪",
    groups: ["作品混剪"],
    tags: ["Showreel", "03:14"],
    description: "集中展示工具开发、交互效果、动画与程序化场景制作。",
    video: "assets/showcase/reel.mp4",
    fallback: "Show.mp4",
    duration: "03:14"
  }
];
