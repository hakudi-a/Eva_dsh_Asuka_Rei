# 适用于 DeepSeek Harness Desktop 的 Evangelion 主题

[English](README.md) · [Русский](README.ru.md) · [中文](README.zh.md)

**版本 1.3.2** 面向 DeepSeek Harness Desktop 0.4.0-rc.2，同时保留对 0.3 分支（自 0.3.0-rc.4 起）的兼容范围：`>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-rc.1 <0.5.0-0`。

**深色模式 · 明日香（EVA-02）。** 石墨色背景 `#19191D`，暖色浅色文字，红色的“新会话”按钮 `#B42943`，绿色的发送按钮 `#A8CB6B`。橙色用于高亮警告与进行中的工作。聊天区边缘是明日香的线稿轮廓。

**浅色模式 · 绫波丽（EVA-00）。** 瓷白背景 `#F7F9FC`，按钮与面板采用冷蓝色 `#3A6390`，错误与个别强调色采用柔和的酒红色。聊天区中会出现绫波丽的轮廓。

在新会话界面中，角色伫立在左侧；输入框右侧后方可见制图网格以及两个 EVA 膝上视图的图纸。图纸图层依据 ALHMAZ-ART 的图稿绘制（见 `NOTICE`）。角色与 EVA 的轮廓均使用各自配色中“新会话”按钮的颜色。在对话中，角色的淡色肖像会出现在右下角。

主题切换位于 **设置 → 通用 → 外观**：“深色”启用明日香，“浅色”启用绫波丽，“系统”跟随操作系统的外观。

`client.js` 定义了各套配色及其用途，软件包通过 `ctx.theme.overrideTokens` 应用它们。

## 屏幕截图

新会话界面与主题插画。工作区与项目名称、会话标题、余额及优惠信息已做马赛克处理。

### 深色 · 明日香（EVA-02）

![深色主题：新会话界面上的明日香与 EVA-02 图纸](assets/screenshot-dark.png)

### 浅色 · 绫波丽（EVA-00）

![浅色主题：新会话界面上的绫波丽与 EVA-00 图纸](assets/screenshot-light.png)

## Windows

1. 安装 DeepSeek Harness Desktop 并至少启动一次。
2. 通过“管理 dsh 命令…”（Manage dsh Command…）注册 CLI，然后从菜单或托盘图标完全退出应用。
3. 解压 ZIP，并在包含 `dsh-theme-asuka-1.3.2.tgz` 的文件夹中打开新的 PowerShell 窗口。
4. 检查 CLI 版本并安装软件包。

```powershell
dsh --version
dsh plugin --profile desktop add "./dsh-theme-asuka-1.3.2.tgz" --ignore-scripts
```

请使用 Desktop 自带的 CLI。如果本机存在多个安装，可用 `Get-Command dsh -All` 查看各自的路径。

## macOS

1. 至少启动一次 DeepSeek Harness，然后通过应用菜单或 ⌘Q 完全退出。
2. 解压 ZIP，并在包含 `dsh-theme-asuka-1.3.2.tgz` 的文件夹中打开“终端”。
3. 如果应用位于“应用程序”文件夹，请执行下方命令；如果应用保存在其他位置，请替换为实际路径。

```sh
"/Applications/DeepSeek Harness.app/Contents/Resources/runtime/cli/bin/dsh" --version
"/Applications/DeepSeek Harness.app/Contents/Resources/runtime/cli/bin/dsh" plugin --profile desktop add "./dsh-theme-asuka-1.3.2.tgz" --ignore-scripts
```

## 选择主题与卸载

安装命令也会更新先前已安装的 `dsh-theme-asuka` 软件包。启动 Desktop 并打开 **设置 → 通用 → 外观**。“深色”启用明日香，“浅色”启用绫波丽，“系统”跟随操作系统的外观。

卸载前请完全退出 Desktop，使用同一个 CLI 执行 `dsh plugin --profile desktop remove dsh-theme-asuka`，然后重新启动应用。

## 背景插图

所有插图均为透明背景，由内置 ImageGen 生成；EVA 图纸图层改编自 ALHMAZ-ART 的图稿（见 `NOTICE`）。生成时使用的描述收录于 `docs/ART-PROMPTS.md`。

| 资源 | 出现位置 | 说明 |
| --- | --- | --- |
| `assets/asuka-full-figure.svg` | 新会话界面（深色） | 全身的明日香，姿势参照用户提供的镜像参考；轮廓采用柔和的红色 `#B42943`，与 EVA-02 图纸及“新会话”按钮一致 |
| `assets/rei-full-figure.svg` | 新会话界面（浅色） | 全身的绫波丽，一只手抬至太阳穴；素色轮廓着以 `#3A6390`，即浅色配色中“新会话”按钮的颜色 |
| `assets/eva-02-blueprint.svg` | 输入框右侧后方（深色） | 制图网格上的 EVA-02 图纸视图 |
| `assets/eva-00-blueprint.svg` | 输入框右侧后方（浅色） | 制图网格上的 EVA-00 图纸视图 |
| `assets/asuka-linework.png` | 对话区（深色） | 右下角的淡灰色线稿肖像水印 |
| `assets/rei-linework.png` | 对话区（浅色） | 右下角的炭灰色线稿肖像水印 |

## 文档与许可

DeepSeek Harness Desktop 的文档见[官方仓库](https://github.com/deepseek-ai/deepseek-harness/blob/master/apps/desktop/README.md)。插图作者与第三方素材致谢列于 `NOTICE`；主题代码以 MIT 许可证发布，见 `LICENSE`。

本项目是非官方、非商业的爱好者作品，与 Evangelion 版权方及 DeepSeek 均无关联，也未获其赞助或认可。
