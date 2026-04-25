# electron-vite-template

![GitHub stars](https://img.shields.io/github/stars/canvascat/electron-vite-template?color=fa6470)
![GitHub issues](https://img.shields.io/github/issues/canvascat/electron-vite-template?color=d8b22d)
![GitHub license](https://img.shields.io/github/license/canvascat/electron-vite-template)
[![Required Node.JS >= 20.19.0](https://img.shields.io/static/v1?label=node&message=%3E=20.19.0&logo=node.js&color=3f893e)](https://nodejs.org/about/releases)

[English](README.md) | 简体中文

## 概述

📦 **开箱即用** - 现代化的 Electron + Vite + React + TypeScript 模板  
🎯 **基于最新技术栈** - React 19, Vite+ / Vite 8, Electron 37, Tailwind CSS 4  
🌱 **易于扩展** - 结构清晰，可塑性强的架构  
💪 **类型安全开发** - 完整的 TypeScript 支持，严格模式  
🔩 **统一工具链** - Vite+ 集成 Vite、Vitest、Oxlint、Oxfmt 和任务运行  
🎨 **美观的 UI** - shadcn/ui 组件库配合 Tailwind CSS  
🖥 **多窗口支持** - 轻松实现多窗口应用  
🔄 **自动更新** - 内置 electron-updater 集成  
🔗 **类型安全 IPC** - tipc-electron 提供类型安全的进程间通信

## 快速开始

```sh
# clone the project
git clone https://github.com/canvascat/electron-vite-template.git

# enter the project directory
cd electron-vite-template

# install dependency
vp install

# develop
vp dev
```

## 调试

![electron-vite-react-debug.gif](/electron-vite-react-debug.gif)

## 🚀 特性

- **React 19** - 最新的 React，支持并发特性
- **Vite+ / Vite 8** - 统一工具链，使用 Rolldown 构建引擎
- **Electron 37** - 最新的 Electron，安全改进
- **TypeScript 5.9** - 完整的类型安全和智能提示
- **Tailwind CSS 4** - 现代化的实用优先 CSS 框架
- **shadcn/ui** - 美观且可访问的组件库
- **tipc-electron** - 类型安全的 IPC 通信，类似 tRPC 的 API 设计
- **Vite+** - 统一封装开发、构建、测试、代码检查、格式化和依赖管理
- **Oxlint / Oxfmt** - Vite+ 内置的快速代码检查与格式化
- **Vitest** - 通过 Vite+ 运行的测试框架
- **Playwright** - 端到端测试
- **自动更新** - 内置 electron-updater 集成

## 目录结构

熟悉的 React 应用结构，集成 Electron：

```tree
├── electron                                 Electron 相关代码
│   ├── main                                 主进程源码
│   │   ├── functions                       tipc-electron API 路由
│   │   └── tipc.ts                         tipc-electron 配置
│   └── preload                              预加载脚本源码
│
├── release                                  生产构建后生成的目录
│   └── {version}
│       ├── {os}-{os_arch}                   未打包的应用可执行文件
│       └── {app_name}_{version}.{ext}       应用安装文件
│
├── public                                   静态资源
└── src                                      渲染进程源码，React 应用
    ├── components/                          React 组件
    │   ├── ui/                             shadcn/ui 组件
    │   └── update/                         自动更新组件
    ├── assets/                             静态资源
    ├── lib/                                工具函数
    │   └── tipc.ts                         tipc-electron 客户端
    ├── type/                               TypeScript 类型定义
    └── demos/                              示例代码
```

<!--
## 🚨 这需要留神

默认情况下，该模板在渲染进程中集成了 Node.js，如果你不需要它，你只需要删除下面的选项. [因为它会修改 Vite 默认的配置](https://github.com/electron-vite/vite-plugin-electron-renderer#config-presets-opinionated).

```diff
# vite.config.ts

export default {
  plugins: [
    ...
-   // Use Node.js API in the Renderer-process
-   renderer({
-     nodeIntegration: true,
-   }),
    ...
  ],
}
```
-->

## 🔧 开发

```sh
# 开发环境
vp dev

# 生产构建
vp build

# 预览生产构建
vp preview

# 运行测试
vp build --mode=test && vp test

# 代码检查
vp lint

# 代码格式化
vp fmt . --write
```

## 🎨 UI 组件

本模板包含 [shadcn/ui](https://ui.shadcn.com/) 组件：

- **Button** - 多功能按钮组件，支持多种变体
- **Card** - 内容容器，包含头部、内容和底部
- **Dialog** - 模态对话框组件
- **Progress** - 进度指示器
- **Alert** - 通知提醒组件
- **Badge** - 状态指示徽章组件

添加更多组件：

```sh
vp dlx shadcn@latest add [component-name]
```

## 🔗 类型安全 IPC 通信

该模板使用 **tipc-electron** 进行类型安全的进程间通信，采用类似 tRPC 的 API 设计。

### 特性

- **🔒 完全类型安全** - 基于 TypeScript 的端到端类型推断
- **🚀 易于使用** - 类似 tRPC 的直观 API 设计
- **📡 多种通信模式** - 支持请求-响应、事件发射和实时订阅
- **🌊 响应式编程** - 基于 RxJS Observable 的订阅机制
- **🔄 自动化管理** - 自动管理和清理订阅

### 快速示例

```typescript
// 主进程 - 定义 API 路由
export const appRouter = {
	counter: {
		subscribe: procedure.subscription(() => counter$),
		increment: procedure.handle(() => {
			const current = counter$.value;
			counter$.next(current + 1);
			return current + 1;
		}),
	},
	logger: {
		info: procedure.on((message: string) => {
			console.log(`[INFO] ${message}`);
		}),
	},
};

// 渲染进程 - 使用 API
import tipc from "@/lib/tipc";

// 订阅实时数据
const unsubscribe = tipc.counter.subscribe.subscribe((count) => {
	console.log(`计数器: ${count}`);
});

// 调用 API 方法
await tipc.counter.increment.invoke();
tipc.logger.info.emit("计数器已增加");
```

详细文档请查看 [TIPC 迁移指南](TIPC_MIGRATION.md)。

## 🔄 自动更新

使用 `electron-updater` 的内置自动更新功能。详情请参阅[更新文档](src/components/update/README.zh-CN.md)。

## 🧪 测试

- **测试运行**: Vite+ 内置 Vitest
- **端到端测试**: Playwright 端到端测试
- **组件测试**: React Testing Library 集成

## 📦 包管理

本项目使用 **Vite+ (`vp`)** 统一管理依赖，并由 `packageManager` 字段委托给 pnpm：

```sh
# 安装依赖
vp install

# 添加新依赖
vp add [package-name]

# 添加开发依赖
vp add -D [package-name]
```

## 🔧 配置文件

- **vite.config.ts** - Vite+ 配置，包含 Vite、Vitest、Oxlint、Oxfmt、staged hooks 和 Electron 插件
- **electron-builder.json** - Electron Builder 配置
- **tsconfig.json** - TypeScript 配置
- **components.json** - shadcn/ui 配置
- **AGENTS.md** - Vite+ Agent 协作说明
- **.vite-hooks/** - Vite+ Git hooks

## 🚨 安全考虑

本模板遵循 **Electron 安全最佳实践**，默认在渲染进程中禁用了 Node.js API。 。

## ❔ 常见问题

- [C/C++ addons, Node.js modules - Pre-Bundling](https://github.com/electron-vite/vite-plugin-electron-renderer#dependency-pre-bundling)
- [dependencies vs devDependencies](https://github.com/electron-vite/vite-plugin-electron-renderer#dependencies-vs-devdependencies)
- [shadcn/ui 文档](https://ui.shadcn.com/)
- [Tailwind CSS 文档](https://tailwindcss.com/docs)

## 📚 文档

- [Development Guide](DEVELOPMENT.en.md) - 详细的英文开发指南
- [开发指南](DEVELOPMENT.md) - 详细的中文开发指南
- [TIPC Migration Guide](TIPC_MIGRATION.md) - 类型安全 IPC 通信指南
- [自动更新文档](src/components/update/README.zh-CN.md) - 自动更新功能文档

## 📄 许可证

[MIT](LICENSE) © [canvascat](https://github.com/canvascat)
