# 聊天气泡

适用于 SillyTavern 和 TauriTavern 的聊天美化扩展，支持两人私聊、多人群聊和跑团。

## 安装

在「扩展 → 安装扩展」中粘贴下面的地址，刷新后从「魔法棒 → 聊天气泡」打开设置。已安装旧版可直接检查更新。提示词注入和世界书同步需要启用酒馆助手。

```text
https://github.com/1842a-droid/tavern-chat-bubbles
```

## 常用设置

| 入口 | 用法 |
|---|---|
| 规则 → 输出格式 → 提示词方案 | 选择「普通聊天 · 私聊与群聊」或「跑团群聊」，点「应用」。开启临时注入，或点「写入世界书」。已关联世界书时点「更新世界书」。 |
| 角色 → 角色与头像 | 导入图片后拖动取景，双指或滑杆缩放，点「保存人物设置」。可为不同角色设置别名和头像框。 |
| 角色 → 导入与方案 → 外观配置 | 为同一角色或群聊保存多套本机方案。先应用气泡和人物设置，再输入方案名并点「保存外观方案」。选择方案和应用范围后，点「应用外观方案」。 |
| 气泡 → 主题馆 | 在「预览选项」上方切换短句和长句。展开或收起选项不影响气泡宽度。 |
| 气泡 → 配色造型 → 气泡字体 | 开启「本设备总开关」，选择字体和应用范围，点「应用当前编辑」。默认跟随酒馆。 |
| 排版 → 聊天显示 | 切换分楼或同层群聊。默认渲染最新 10 层，填 0 渲染全部。只改变显示，不修改聊天记录。 |
| 排版 → 聊天显示 → 每条气泡显示发言人 ID | 默认每条气泡都显示名字，包括同一段拆出的后续气泡。关闭可统一隐藏名字，头像仍按原设置显示。 |
| 排版 → 聊天显示 → 每条气泡字数上限 | 默认 70 字。填入至少 10 的整数并点「保存上限」，填 0 关闭按字数拆分。超出 5 字以内（含标点）仍显示为一条，例如设为 70 字时，75 字也只显示一个气泡。更长的内容优先在句末拆分，逗号不触发拆分。此设置不修改提示词或聊天记录。 |
| 排版 → 聊天显示 → 旁白气泡 | 默认将无发言人的 AI 正文显示为旁白气泡。关闭后保留原文，已署名的气泡和玩家消息不受影响。分楼和同层群聊共用此开关。 |
| 排版 → 聊天显示 → 旁白名称 | 输入名称后点别处或按回车保存，留空恢复「旁白」。设置按当前角色或群聊保存。 |
| 规则 → 表情包 | 每行填写 `名称--图片直链`。点「保存并写入规则和名录」会同时保存「输出格式」编辑框中的提示词和表情名称。已关联时可点「保存并更新规则和名录」。单独保存链接库只同步名称，不上传本地图片链接。 |

## 外观方案

选择「整个档案」会恢复保存时的主题、字体、排版、头像、头像框和人物列表。指定单个发言人时，只恢复方案中该人物的外观，保留当前名字、别名、公共排版和其他人的设置。切换方案不影响聊天记录、提示词和世界书。

需要保留当前搭配时，切换前请先保存一份。使用相同名称可以确认覆盖，删除方案不会撤销已应用的外观。跨设备使用时，可在「导入与导出外观配置」中导出当前外观，在另一台设备导入后另存为方案。

## 字体预览

常用字体优先使用设备已安装的字体。缺少黑体、微软雅黑时会尝试思源黑体，宋体、楷体和仿宋分别使用思源宋体、汇迹正楷和朱雀仿宋。想在不同设备上尽量保持一致，可以直接选择对应的在线字体。点击下表中的字体名可在 [ZeoSeven Fonts](https://fonts.zeoseven.com/) 查看样张。

| 分类 | 字体 |
|---|---|
| 黑体与等宽 | [思源黑体](https://fonts.zeoseven.com/items/69/)、[霞鹜新晰黑](https://fonts.zeoseven.com/items/19/)、[霞鹜 975 黑体](https://fonts.zeoseven.com/items/185/)、[霞鹜漫黑](https://fonts.zeoseven.com/items/134/)、[得意黑](https://fonts.zeoseven.com/items/92/)、[Maple 等宽](https://fonts.zeoseven.com/items/442/) |
| 宋体与明朝 | [思源宋体](https://fonts.zeoseven.com/items/285/)、[霞鹜新致宋](https://fonts.zeoseven.com/items/22/)、[朱雀仿宋](https://fonts.zeoseven.com/items/7/)、[仲春仿宋](https://fonts.zeoseven.com/items/583/)、[汇文明朝](https://fonts.zeoseven.com/items/256/)、[京华老宋](https://fonts.zeoseven.com/items/309/)、[站酷小薇](https://fonts.zeoseven.com/items/265/) |
| 楷书与手写 | [霞鹜文楷](https://fonts.zeoseven.com/items/292/)、[霞鹜臻楷](https://fonts.zeoseven.com/items/2/)、[汇迹正楷](https://fonts.zeoseven.com/items/482/)、[马善政毛笔楷书](https://fonts.zeoseven.com/items/31/)、[仓耳非白](https://fonts.zeoseven.com/items/480/)、[写意体](https://fonts.zeoseven.com/items/802/)、[云峰寒蝉体](https://fonts.zeoseven.com/items/444/)、[荆南缘默体](https://fonts.zeoseven.com/items/133/) |
| 圆体与趣味 | [寒蝉全圆](https://fonts.zeoseven.com/items/3/)、[江城圆体](https://fonts.zeoseven.com/items/59/)、[仓耳舒圆体](https://fonts.zeoseven.com/items/481/)、[猫啃糖圆](https://fonts.zeoseven.com/items/383/)、[猫啃珠圆体](https://fonts.zeoseven.com/items/88/)、[猫啃忘形圆](https://fonts.zeoseven.com/items/519/)、[站酷快乐体](https://fonts.zeoseven.com/items/47/)、[缝合像素](https://fonts.zeoseven.com/items/570/)、[抖音美好体](https://fonts.zeoseven.com/items/84/)、[庞门正道粗书体](https://fonts.zeoseven.com/items/259/)、[荆南波波黑](https://fonts.zeoseven.com/items/298/) |

## 消息示例

```text
[text|小满|我到楼下啦|18:05]
[text|阿遥|等我两分钟]
[sticker|阿遥|飞奔]
```

参考 ClameCyrus 的《线上聊天气泡 通用版 v15.8》。
