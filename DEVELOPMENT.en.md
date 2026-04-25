# Development Guide

## Project Overview

This is a modern Electron + Vite + React + TypeScript desktop application development template that integrates the latest technology stack and development tools.

## Technology Stack

### Core Frameworks

- **React 19** - Latest React framework with concurrent features
- **Vite+ / Vite 8** - Unified toolchain powered by Rolldown
- **Electron 37** - Latest Electron framework with security improvements
- **TypeScript 5.9** - Full type safety and IntelliSense

### Styling and UI

- **Tailwind CSS 4** - Modern utility-first CSS framework
- **shadcn/ui** - Beautiful and accessible component library
- **Lucide React** - Modern icon library

### Development Tools

- **Vite+** - Unified workflow for development, build, test, lint, format, and dependencies
- **Oxlint / Oxfmt** - Fast linting and formatting built into Vite+
- **Vitest** - Test runner provided through Vite+
- **Playwright** - End-to-end testing

### Package Management

- **Vite+ (`vp`)** - Unified dependency workflow that delegates to pnpm

## Project Structure

```
electron-vite-template/
├── electron/                    # Electron-related code
│   ├── main/                   # Main process source code
│   │   ├── index.ts           # Main process entry
│   │   └── update.ts          # Auto-update logic
│   └── preload/               # Preload scripts source code
│       └── index.ts           # Preload script
├── src/                       # Renderer process source code
│   ├── components/            # React components
│   │   ├── ui/               # shadcn/ui components
│   │   │   ├── alert.tsx     # Alert component
│   │   │   ├── badge.tsx     # Badge component
│   │   │   ├── button.tsx    # Button component
│   │   │   ├── card.tsx      # Card component
│   │   │   ├── dialog.tsx    # Dialog component
│   │   │   └── progress.tsx  # Progress component
│   │   └── update/           # Auto-update components
│   │       └── index.tsx     # Update interface
│   ├── assets/               # Static assets
│   ├── demos/                # Example code
│   ├── lib/                  # Utility functions
│   │   └── utils.ts          # Common utility functions
│   ├── type/                 # TypeScript type definitions
│   ├── App.tsx               # Main application component
│   ├── index.css             # Global styles
│   └── main.tsx              # Renderer process entry
├── public/                   # Static assets
├── test/                     # Test files
├── build/                    # Build output
├── release/                  # Release files
└── Configuration files
    ├── package.json          # Project configuration
    ├── vite.config.ts        # Vite+ unified configuration
    ├── electron-builder.json # Electron Builder configuration
    ├── tsconfig.json         # TypeScript configuration
    ├── components.json       # shadcn/ui configuration
    ├── AGENTS.md             # Vite+ agent instructions
    └── .vite-hooks/          # Vite+ Git hooks
```

## Development Environment Setup

### 1. Install Dependencies

```sh
# Install dependencies using Vite+
vp install
```

### 2. Development Mode

```sh
# Start development server
vp dev
```

This will start:

- Vite development server (http://localhost:7777)
- Electron main process
- Hot reload support

### 3. Build Application

```sh
# Build production version
vp build
```

The build process includes:

- TypeScript compilation
- Vite+ / Vite build
- Electron Builder packaging

### 4. Preview Build

```sh
# Preview production build
vp preview
```

## Development Standards

### Code Style

The project uses the following tools to ensure code quality:

- **Oxlint** - Fast linting built into Vite+
- **Oxfmt** - Code formatting built into Vite+
- **TypeScript** - Type checking

```sh
# Code linting
vp lint

# Code formatting
vp fmt . --write

# Format, lint, and type checks
vp check
```

### Component Development

#### shadcn/ui Components

The project uses the shadcn/ui component library, with all components located in the `src/components/ui/` directory.

Add new components:

```sh
vp dlx shadcn@latest add [component-name]
```

#### Custom Components

When creating custom components, follow these standards:

1. Use TypeScript strict mode
2. Use functional components and Hooks
3. Use Tailwind CSS for styling
4. Support dark mode
5. Use `cn()` function to merge class names

```tsx
import { cn } from "@/lib/utils";

interface MyComponentProps {
	className?: string;
	children: React.ReactNode;
}

export function MyComponent({ className, children }: MyComponentProps) {
	return <div className={cn("base-classes", className)}>{children}</div>;
}
```

### Styling Standards

#### Tailwind CSS

- Use Tailwind CSS 4.x
- Support dark mode: `dark:bg-gray-800`
- Use responsive design: `md:text-lg`
- Use Tailwind classes for animations: `transition-all duration-200`

#### Dark Mode

The project supports dark mode using the `dark:` prefix:

```tsx
<div className="bg-white dark:bg-gray-900 text-black dark:text-white">Content</div>
```

### TypeScript Standards

- Strictly use TypeScript, avoid `any` types
- Define types for all function parameters and return values
- Use interfaces to define complex object types
- Prefer `const` and `let`, avoid `var`

### Electron Development

#### IPC Communication

Use type-safe IPC communication:

```typescript
// Send message
await window.electron.ipcRenderer.invoke("channel-name", data);

// Listen for message
window.electron.ipcRenderer.on("channel-name", callback);
```

#### Main Process Development

Main process code is located in the `electron/main/` directory:

- `index.ts` - Main process entry
- `update.ts` - Auto-update logic

#### Preload Scripts

Preload scripts are located in the `electron/preload/` directory and are used to safely expose APIs to the renderer process.

## Testing

### Unit Testing

Use Vitest through Vite+:

```sh
# Run tests
vp build --mode=test && vp test

# Run tests with watch mode
vp test watch
```

### End-to-End Testing

Use Playwright for end-to-end testing:

```sh
# Run E2E tests
vp build --mode=test && vp test
```

## Auto Update

The project integrates `electron-updater` to implement auto-update functionality.

### Configuration

Configure publish information in `electron-builder.json`:

```json
{
	"publish": {
		"provider": "generic",
		"channel": "latest",
		"url": "https://your-update-server.com/"
	}
}
```

### Usage

Update components are located in the `src/components/update/` directory, providing complete update interface and logic.

## Publishing

### Build Release Version

```sh
# Build for all platforms
vp build

# Build for specific platform
vp run build -- --win
vp run build -- --mac
vp run build -- --linux
```

### Release Files

After building, release files are located in the `release/` directory:

- Unpacked application executable
- Application installer

## Common Issues

### 1. Dependency Installation Issues

If you encounter dependency installation issues, try:

```sh
# Clear cache
vp pm store prune

# Reinstall
vp install
```

### 2. Build Failures

Check:

- Node.js version >= 18.0.0
- All dependencies are correctly installed
- TypeScript configuration is correct

### 3. Development Server Issues

If the development server cannot start:

```sh
# Check port usage
lsof -i :7777

# Use different port
vp dev --port 3000
```

### 4. Electron Security

By default, the project integrates Node.js API in the renderer process. To follow Electron security best practices, you can remove the renderer plugin configuration in `vite.config.ts`.

## Contributing

1. Fork the project
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

[MIT](LICENSE) © [canvascat](https://github.com/canvascat)
