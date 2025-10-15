# Mettle

A production-ready full-stack React application template with integrated Express server, featuring React Router 6 SPA mode, TypeScript, Vitest, Zod and modern tooling.

## 🚀 Tech Stack

- **PNPM**: Fast, disk space efficient package manager
- **Frontend**: React 18 + React Router 6 (SPA) + TypeScript + Vite + TailwindCSS 3
- **Backend**: Express server integrated with Vite dev server
- **Testing**: Vitest
- **UI**: Radix UI + TailwindCSS 3 + Lucide React icons
- **Validation**: Zod for runtime type validation

## 📁 Project Structure

```
client/                   # React SPA frontend
├── pages/                # Route components (Index.tsx = home)
├── components/ui/        # Pre-built UI component library
├── components/layout/    # Layout components (Header, Footer)
├── components/shop/      # Shop-specific components
├── App.tsx               # App entry point with SPA routing setup
└── global.css            # TailwindCSS 3 theming and global styles

server/                   # Express API backend
├── index.ts              # Main server setup (express config + routes)
└── routes/               # API handlers

shared/                   # Types used by both client & server
└── api.ts                # Shared API interfaces

netlify/                  # Netlify deployment configuration
└── functions/            # Serverless functions
```

## ✨ Key Features

### SPA Routing System
- Powered by React Router 6
- `client/pages/Index.tsx` represents the home page
- Routes defined in `client/App.tsx`
- Route files located in `client/pages/` directory

### Styling System
- **Primary**: TailwindCSS 3 utility classes
- **Theme and design tokens**: Configure in `client/global.css`
- **UI components**: Pre-built library in `client/components/ui/`
- **Utility**: `cn()` function combines `clsx` + `tailwind-merge` for conditional classes

### Express Server Integration
- **Development**: Single port (8080) for both frontend/backend
- **Hot reload**: Both client and server code
- **API endpoints**: Prefixed with `/api/`

### Shared Types
Import consistent types in both client and server:
```typescript
import { DemoResponse } from '@shared/api';
```

Path aliases:
- `@shared/*` - Shared folder
- `@/*` - Client folder

## 🛠️ Development Commands

```bash
pnpm dev        # Start dev server (client + server)
pnpm build      # Production build
pnpm start      # Start production server
pnpm typecheck  # TypeScript validation
pnpm test       # Run Vitest tests
```

## 🚀 Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/Parth7487/mettle.git
   cd mettle
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Start development server**
   ```bash
   pnpm dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:8080`

## 📝 Adding Features

### New API Route
1. **Optional**: Create a shared interface in `shared/api.ts`:
```typescript
export interface MyRouteResponse {
  message: string;
  // Add other response properties here
}
```

2. Create a new route handler in `server/routes/my-route.ts`:
```typescript
import { RequestHandler } from "express";
import { MyRouteResponse } from "@shared/api";

export const handleMyRoute: RequestHandler = (req, res) => {
  const response: MyRouteResponse = {
    message: 'Hello from my endpoint!'
  };
  res.json(response);
};
```

3. Register the route in `server/index.ts`:
```typescript
import { handleMyRoute } from "./routes/my-route";

app.get("/api/my-endpoint", handleMyRoute);
```

### New Page Route
1. Create component in `client/pages/MyPage.tsx`
2. Add route in `client/App.tsx`:
```typescript
<Route path="/my-page" element={<MyPage />} />
```

## 🎨 UI Components

This project includes a comprehensive UI component library built with Radix UI and styled with TailwindCSS:

- **Layout**: Accordion, Card, Separator, Tabs
- **Forms**: Button, Input, Select, Checkbox, Radio Group
- **Navigation**: Breadcrumb, Navigation Menu, Pagination
- **Feedback**: Alert, Toast, Progress, Skeleton
- **Overlay**: Dialog, Popover, Tooltip, Sheet
- **Data Display**: Table, Avatar, Badge, Calendar
- **And many more...**

## 🚀 Deployment

### Netlify
The project is configured for Netlify deployment with:
- `netlify.toml` configuration
- Serverless functions in `netlify/functions/`
- Automatic builds and deployments

### Production Build
```bash
pnpm build
pnpm start
```

## 🧪 Testing

Run tests with Vitest:
```bash
pnpm test
```

## 📦 Package Management

This project uses PNPM for fast, efficient package management. Key benefits:
- Faster installs
- Disk space efficient
- Strict dependency resolution
- Workspace support

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with [Vite](https://vitejs.dev/)
- UI components from [Radix UI](https://www.radix-ui.com/)
- Styling with [TailwindCSS](https://tailwindcss.com/)
- Icons from [Lucide React](https://lucide.dev/)
- Type safety with [TypeScript](https://www.typescriptlang.org/)

---

**Happy coding! 🎉**
