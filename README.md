# electron-vite-template

![GitHub stars](https://img.shields.io/github/stars/canvascat/electron-vite-template?color=fa6470)
![GitHub issues](https://img.shields.io/github/issues/canvascat/electron-vite-template?color=d8b22d)
![GitHub license](https://img.shields.io/github/license/canvascat/electron-vite-template)
[![Required Node.JS >= 20.19.0](https://img.shields.io/static/v1?label=node&message=%3E=20.19.0&logo=node.js&color=3f893e)](https://nodejs.org/about/releases)

English | [简体中文](README.zh-CN.md)

## 👀 Overview

📦 **Ready out of the box** - Modern Electron + Vite + React + TypeScript template  
🎯 **Based on the latest tech stack** - React 19, Vite+ / Vite 8, Electron 37, Tailwind CSS 4  
🌱 **Easily extendable** - Well-structured and customizable architecture  
💪 **Type-safe development** - Full TypeScript support with strict mode  
🔩 **Unified tooling** - Vite+ integrates Vite, Vitest, Oxlint, Oxfmt, and task running  
🎨 **Beautiful UI** - shadcn/ui components with Tailwind CSS  
🖥 **Multi-window support** - Easy to implement multiple windows  
🔄 **Auto-update** - Built-in electron-updater integration  
🔗 **Type-safe IPC** - tipc-electron for type-safe inter-process communication

## 🛫 Quick Setup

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

## 🐞 Debug

![electron-vite-react-debug.gif](/electron-vite-react-debug.gif)

## 🚀 Features

- **React 19** - Latest React with concurrent features
- **Vite+ / Vite 8** - Unified toolchain powered by Rolldown
- **Electron 37** - Latest Electron with security improvements
- **TypeScript 5.9** - Full type safety and IntelliSense
- **Tailwind CSS 4** - Modern utility-first CSS framework
- **shadcn/ui** - Beautiful and accessible component library
- **tipc-electron** - Type-safe IPC communication with tRPC-like API
- **Vite+** - Unified wrapper for dev, build, test, lint, format, and dependency workflows
- **Oxlint / Oxfmt** - Fast linting and formatting built into Vite+
- **Vitest** - Test runner provided through Vite+
- **Playwright** - End-to-end testing
- **Auto-update** - Built-in electron-updater integration

## 📂 Directory structure

Familiar React application structure with Electron integration:

```tree
├── electron                                 Electron-related code
│   ├── main                                 Main-process source code
│   │   ├── functions                       tipc-electron API routes
│   │   └── tipc.ts                         tipc-electron configuration
│   └── preload                              Preload-scripts source code
│
├── release                                  Generated after production build
│   └── {version}
│       ├── {os}-{os_arch}                   Unpacked application executable
│       └── {app_name}_{version}.{ext}       Installer for the application
│
├── public                                   Static assets
└── src                                      Renderer source code, React application
    ├── components/                          React components
    │   ├── ui/                             shadcn/ui components
    │   └── update/                         Auto-update components
    ├── assets/                             Static assets
    ├── lib/                                Utility functions
    │   └── tipc.ts                         tipc-electron client
    ├── type/                               TypeScript type definitions
    └── demos/                              Example code
```

<!--
## 🚨 Be aware

This template integrates Node.js API to the renderer process by default. If you want to follow **Electron Security Concerns** you might want to disable this feature. You will have to expose needed API by yourself.

To get started, remove the option as shown below. This will [modify the Vite configuration and disable this feature](https://github.com/electron-vite/vite-plugin-electron-renderer#config-presets-opinionated).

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

## 🔧 Development

```sh
# Development
vp dev

# Build for production
vp build

# Preview production build
vp preview

# Run tests
vp build --mode=test && vp test

# Lint code
vp lint

# Format code
vp fmt . --write
```

## 🎨 UI Components

This template includes [shadcn/ui](https://ui.shadcn.com/) components:

- **Button** - Versatile button component with variants
- **Card** - Content container with header, content, and footer
- **Dialog** - Modal dialog component
- **Progress** - Progress indicator
- **Alert** - Alert component for notifications
- **Badge** - Badge component for status indicators

To add more components:

```sh
vp dlx shadcn@latest add [component-name]
```

## 🔗 Type-Safe IPC Communication

This template uses **tipc-electron** for type-safe inter-process communication with a tRPC-like API design.

### Features

- **🔒 Fully Type-Safe** - End-to-end type inference powered by TypeScript
- **🚀 Easy to Use** - Intuitive API design similar to tRPC
- **📡 Multiple Communication Modes** - Support for request-response, event emission, and real-time subscriptions
- **🌊 Reactive Programming** - Subscription mechanism based on RxJS Observable
- **🔄 Automated** - Automatic management and cleanup of subscriptions

### Quick Example

```typescript
// Main process - Define API routes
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

// Renderer process - Use the API
import tipc from "@/lib/tipc";

// Subscribe to real-time data
const unsubscribe = tipc.counter.subscribe.subscribe((count) => {
	console.log(`Counter: ${count}`);
});

// Call API methods
await tipc.counter.increment.invoke();
tipc.logger.info.emit("Counter incremented");
```

See [TIPC Migration Guide](TIPC_MIGRATION.md) for detailed documentation.

## 🔄 Auto Update

Built-in auto-update functionality using `electron-updater`. See [update documentation](src/components/update/README.md) for details.

## 🧪 Testing

- **Tests**: Vitest through Vite+
- **E2E Tests**: Playwright for end-to-end testing
- **Component Tests**: React Testing Library integration

## 📦 Package Management

This project uses **Vite+ (`vp`)** for dependency workflows and delegates to pnpm through the `packageManager` field:

```sh
# Install dependencies
vp install

# Add new dependency
vp add [package-name]

# Add development dependency
vp add -D [package-name]
```

## 🔧 Configuration Files

- **vite.config.ts** - Vite+ configuration for Vite, Vitest, Oxlint, Oxfmt, staged hooks, and Electron plugin
- **electron-builder.json** - Electron Builder configuration
- **tsconfig.json** - TypeScript configuration
- **components.json** - shadcn/ui configuration
- **AGENTS.md** - Vite+ agent instructions
- **.vite-hooks/** - Vite+ Git hooks

## 🚨 Security Considerations

This template follows **Electron Security Best Practices** and disables Node.js API in the renderer process by default.

## ❔ FAQ

- [C/C++ addons, Node.js modules - Pre-Bundling](https://github.com/electron-vite/vite-plugin-electron-renderer#dependency-pre-bundling)
- [dependencies vs devDependencies](https://github.com/electron-vite/vite-plugin-electron-renderer#dependencies-vs-devdependencies)
- [shadcn/ui Documentation](https://ui.shadcn.com/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## 📚 Documentation

- [Development Guide](DEVELOPMENT.en.md) - Detailed development guide
- [开发指南](DEVELOPMENT.md) - 详细的中文开发指南
- [TIPC Migration Guide](TIPC_MIGRATION.md) - Type-safe IPC communication guide
- [Auto Update Documentation](src/components/update/README.md) - Auto-update feature documentation

## 📄 License

[MIT](LICENSE) © [canvascat](https://github.com/canvascat)
