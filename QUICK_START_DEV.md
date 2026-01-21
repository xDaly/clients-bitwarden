# Quick Start: Testing KeeperPass UI in Bitwarden Client

## Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Git (for cloning the repo)

## Setup Instructions

### 1. Install Dependencies

```bash
cd /path/to/clients-bitwarden
npm install
# or
yarn install
```

### 2. Build the Web Project

```bash
cd apps/web
npm run build:oss:watch
# or for development with hot reload:
npm run build:oss:watch
```

The dev server will start at `http://localhost:4200`

### 3. Access the Dev Vault Component

Navigate to:

```
http://localhost:4200/vault/dev
```

**Note**: This route does NOT require authentication and shows mock data.

## What You'll See

The dev vault component displays:

### Left Sidebar (Desktop Only)
- KeeperPass logo and version
- Navigation sections:
  - **Vaults & Items**: All Vaults (24), Recently Used (7), Favorites (0), Attachments (0), My Vault (10)
  - **Orgs & Teams**: ALTIIM, YZY DIGITAL (collapsible)
  - **More**: Security Report (6), Password Generator, Settings
- Footer icons: Lock, Sync

### Middle Column
- Search bar to filter items
- List of 8 mock vault items:
  1. AA PROD dockerhub (login)
  2. azure container registry (login)
  3. bitwarden client (note)
  4. clickup (login)
  5. COMMON WORKFLOWS (note, shared)
  6. devops (note)
  7. Directus (note)
  8. DOCKER (note, shared)

### Right Column (Desktop Only)
- Selected item details
- Edit, Share, Delete buttons
- Empty state when no item selected

## Responsive Behavior

### Desktop (768px+)
- All three columns visible
- Sidebar fixed width (256px)
- Item list fixed width (384px)
- Detail view fills remaining space

### Mobile (<768px)
- Only item list visible
- Sidebar and detail view hidden
- Full-width item list

## Testing Features

### 1. Search Functionality
- Type in the search bar to filter items by name
- Works in real-time with ngModel binding

### 2. Item Selection
- Click any item in the list
- Selected item shows blue left border and background
- Detail view updates with selected item information

### 3. Responsive Design
- Resize browser window to test responsive behavior
- Use browser DevTools to test mobile view

### 4. Dark Theme
- All colors follow the KeeperPass design system
- Hover effects on buttons and navigation items
- Proper contrast ratios for accessibility

## File Structure

```
apps/web/src/app/vault/individual-vault/
├── dev-vault.component.ts         # Component logic
├── dev-vault.component.html       # Template (3-column layout)
├── dev-vault.component.scss       # Styles (scrollbar, etc.)
├── vault.component.ts             # Original vault component
├── vault.component.html           # Original template
├── vault.module.ts                # Module (updated with DevVaultComponent)
└── vault-routing.module.ts        # Routing (updated with dev route)
```

## Customization

### Change Mock Data

Edit `dev-vault.component.ts`:

```typescript
mockCiphers = [
  {
    id: "1",
    name: "Your Item Name",
    type: "login", // or "note"
    icon: "docker", // or "azure", "clickup", "note"
    context: "Your Vault",
    username: "user@example.com",
    password: "••••••••",
  },
  // Add more items...
];
```

### Change Colors

Edit the HTML classes to use different colors:

```html
<!-- Change primary accent color -->
<div class="bg-[#007acc]">  <!-- Change #007acc to desired color -->
```

### Add New Sections

Add new navigation sections in the sidebar:

```html
<div class="px-4 py-4 border-t border-[#37373d]">
  <h3 class="text-xs font-semibold text-[#999999] uppercase tracking-wider mb-3">
    New Section
  </h3>
  <nav class="space-y-1">
    <!-- Navigation items -->
  </nav>
</div>
```

## Troubleshooting

### Issue: Component not found

**Solution**: Ensure the component is properly imported in `vault.module.ts`:

```typescript
import { DevVaultComponent } from "./dev-vault.component";

@NgModule({
  imports: [
    // ...
    DevVaultComponent,
  ],
})
```

### Issue: Styles not applying

**Solution**: Check that Tailwind CSS is properly configured:

```bash
# Rebuild Tailwind
npm run build:oss:watch
```

### Issue: ngModel not working

**Solution**: Ensure `FormsModule` is imported in `vault.module.ts`:

```typescript
import { FormsModule } from "@angular/forms";

@NgModule({
  imports: [FormsModule],
})
```

### Issue: Port 4200 already in use

**Solution**: Use a different port:

```bash
ng serve --port 4201
```

## Next Steps

After testing the dev component:

1. **Refactor Existing Vault**: Apply the KeeperPass design to the main `vault.component.ts`
2. **Implement Real Data**: Replace mock data with actual vault items from the service
3. **Add Authentication**: Integrate with existing auth guards
4. **Mobile Navigation**: Add hamburger menu for mobile sidebar
5. **Animations**: Add smooth transitions and animations
6. **Testing**: Write unit tests for the component

## Performance Tips

1. **Use OnPush Change Detection**:
   ```typescript
   @Component({
     changeDetection: ChangeDetectionStrategy.OnPush,
   })
   ```

2. **Lazy Load Detail View**:
   ```typescript
   async loadDetailView(itemId: string) {
     const { DetailViewComponent } = await import('./detail-view.component');
   }
   ```

3. **Implement Virtual Scrolling** for large lists:
   ```html
   <cdk-virtual-scroll-viewport itemSize="80">
     <div *cdkVirtualFor="let item of items">
       <!-- Item template -->
     </div>
   </cdk-virtual-scroll-viewport>
   ```

## Resources

- [KeeperPass UI Implementation Guide](./KEEPERPASS_UI_IMPLEMENTATION.md)
- [Tailwind CSS Docs](https://tailwindcss.com)
- [Angular Docs](https://angular.io)
- [Bitwarden GitHub](https://github.com/bitwarden/clients)

---

**Last Updated**: January 21, 2026
**Version**: 1.0
