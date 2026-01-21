# KeeperPass UI Implementation Guide for Bitwarden Client

## Overview

This document provides a complete guide for implementing the KeeperPass UI design in the Bitwarden Angular web client. The design features a modern dark theme with a 3-column layout (sidebar, item list, detail view) and full responsive support.

## Design System

### Color Palette

```css
--background: #1e1e1e;      /* Main background */
--foreground: #cccccc;      /* Main text color */
--card: #252526;            /* Card/panel background */
--secondary: #333333;       /* Secondary background */
--muted: #37373d;           /* Muted text/borders */
--muted-foreground: #999999; /* Muted text */
--primary: #007acc;         /* Accent color (blue) */
--destructive: #f44747;     /* Error/delete color (red) */
```

### Typography

- **Font Family**: Inter (system font fallback: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto)
- **Heading**: Bold, 24px (detail headers), 18px (section headers)
- **Body**: Regular, 14px
- **Small**: 12px (metadata, labels)
- **Label**: 11px, uppercase, tracking-wider

### Spacing

- Base unit: 4px
- Padding: 16px (p-4), 24px (p-6)
- Gap: 12px (gap-3), 16px (gap-4)
- Border radius: 8px (rounded)

## Component Structure

### 1. Layout Container

**File**: `dev-vault.component.html`

The main container uses a flexbox layout with three columns:

```html
<div class="flex h-screen bg-[#1e1e1e] text-[#cccccc] overflow-hidden">
  <!-- Sidebar -->
  <div class="hidden md:flex md:w-64 ...">
    <!-- Navigation content -->
  </div>

  <!-- Item List -->
  <div class="w-full md:w-96 ...">
    <!-- List content -->
  </div>

  <!-- Detail View -->
  <div class="hidden md:flex md:flex-1 ...">
    <!-- Detail content -->
  </div>
</div>
```

**Responsive Behavior**:
- Desktop (md+): All three columns visible
- Mobile: Only item list visible, sidebar and detail hidden by default

### 2. Sidebar Navigation

**Features**:
- Logo with version number
- Organized sections: "VAULTS & ITEMS", "ORGS & TEAMS", "MORE"
- Active state styling (blue background)
- Item counts with badges
- Collapsible organization groups
- Footer icons (lock, sync)

**Key Classes**:
- `.bg-[#007acc]/20` - Active item background
- `.text-[#007acc]` - Active item text
- `.hover:bg-[#333333]` - Hover state
- `.border-[#37373d]` - Border color

### 3. Item List Column

**Features**:
- Search bar with icon
- Scrollable list of vault items
- Item icons (docker, azure, clickup, note)
- Context breadcrumb (e.g., "My Vault", "ALTIIM / Altiim notes")
- Item title
- Metadata (username/password for logins, note snippet for notes)
- Badges (shared, URL, etc.)
- Selection state (blue left border + background)

**Item Structure**:
```html
<button class="w-full px-4 py-3 text-left ...">
  <div class="flex gap-3">
    <!-- Icon -->
    <div class="flex-shrink-0 w-10 h-10 rounded bg-[#37373d] ...">
      <!-- Icon emoji or SVG -->
    </div>

    <!-- Content -->
    <div class="flex-1 min-w-0">
      <p class="text-xs text-[#999999]">{{ context }}</p>
      <h3 class="text-sm font-medium text-white">{{ title }}</h3>
      <div class="flex flex-wrap gap-2 mt-1">
        <!-- Metadata -->
      </div>
    </div>

    <!-- Badges -->
    <div class="flex-shrink-0 flex gap-1">
      <!-- Badge elements -->
    </div>
  </div>
</button>
```

### 4. Detail View Panel

**Features**:
- Large icon display
- Item title and context
- Metadata sections (username, password, notes)
- Copy buttons for sensitive data
- Action buttons (Edit, Share, Delete)
- Empty state when no item selected

**Detail Sections**:
```html
<!-- Username/Email Section -->
<div class="bg-[#252526] rounded p-4 border border-[#37373d]">
  <label class="text-xs text-[#999999] uppercase tracking-wider font-semibold mb-2 block">
    Username
  </label>
  <div class="flex items-center justify-between">
    <span class="text-[#cccccc]">{{ username }}</span>
    <button class="p-1 hover:bg-[#333333] rounded">
      <!-- Copy icon -->
    </button>
  </div>
</div>
```

### 5. Empty State

**Displayed when**: No item is selected in the detail view

```html
<div class="flex-1 flex items-center justify-center">
  <div class="text-center">
    <div class="inline-block p-4 mb-4">
      <!-- Document icon SVG -->
    </div>
    <p class="text-[#999999]">No item selected.</p>
  </div>
</div>
```

## Tailwind CSS Configuration

### Custom Colors

Add to `tailwind.config.js`:

```javascript
theme: {
  colors: {
    'keeperpass': {
      'bg': '#1e1e1e',
      'bg-secondary': '#252526',
      'bg-tertiary': '#333333',
      'border': '#37373d',
      'text': '#cccccc',
      'text-muted': '#999999',
      'accent': '#007acc',
      'error': '#f44747',
    }
  }
}
```

### Custom Utilities

Add to `index.css`:

```css
@layer components {
  .keeperpass-card {
    @apply bg-[#252526] rounded p-4 border border-[#37373d];
  }

  .keeperpass-button-primary {
    @apply bg-[#007acc] text-white rounded hover:bg-[#007acc]/90 transition-colors;
  }

  .keeperpass-button-secondary {
    @apply bg-[#333333] text-[#cccccc] rounded hover:bg-[#37373d] transition-colors;
  }

  .keeperpass-input {
    @apply bg-[#333333] text-[#cccccc] rounded border border-[#37373d] focus:outline-none focus:border-[#007acc];
  }
}
```

## Integration Steps

### 1. Update Viewport (✅ DONE)

**File**: `apps/web/src/index.html`

```html
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
```

### 2. Create Dev Component (✅ DONE)

**Files Created**:
- `apps/web/src/app/vault/individual-vault/dev-vault.component.ts`
- `apps/web/src/app/vault/individual-vault/dev-vault.component.html`
- `apps/web/src/app/vault/individual-vault/dev-vault.component.scss`

### 3. Register Dev Route (✅ DONE)

**File**: `apps/web/src/app/vault/individual-vault/vault-routing.module.ts`

```typescript
const routes: Routes = [
  {
    path: "",
    component: VaultComponent,
    data: { titleId: "vaults" },
  },
  {
    path: "dev",
    component: DevVaultComponent,
    data: { titleId: "vaults" },
  },
];
```

### 4. Update Vault Module (✅ DONE)

**File**: `apps/web/src/app/vault/individual-vault/vault.module.ts`

```typescript
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { DevVaultComponent } from "./dev-vault.component";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    // ... other imports
    DevVaultComponent,
  ],
})
export class VaultModule {}
```

## Accessing the Dev Component

Once the project is built and running:

```
http://localhost:4200/vault/dev
```

This route **does not require authentication** and displays mock data for testing the UI.

## Responsive Design Implementation

### Mobile Breakpoints

```css
/* Mobile (< 768px) */
- Sidebar: hidden
- Item List: full width
- Detail View: hidden (slides in on selection)

/* Tablet/Desktop (>= 768px) */
- Sidebar: fixed width (w-64 = 256px)
- Item List: fixed width (w-96 = 384px)
- Detail View: flex-1 (remaining space)
```

### Mobile Interactions

**Sidebar Toggle** (not implemented in dev component, but for reference):
```typescript
sidebarOpen = false;

toggleSidebar() {
  this.sidebarOpen = !this.sidebarOpen;
}
```

**Detail View Slide-in** (for mobile):
```html
<div *ngIf="showDetailView" class="fixed right-0 top-0 h-full w-full bg-[#1e1e1e] z-50">
  <!-- Detail content slides in from right -->
</div>
```

## Angular-Specific Considerations

### Two-Way Binding

The dev component uses `[(ngModel)]` for search:

```html
<input [(ngModel)]="searchText" />
```

**Required Module**: `FormsModule` (added to vault.module.ts)

### Structural Directives

```html
<!-- Conditional rendering -->
<ng-container *ngIf="cipher.type === 'login'">
  <!-- Login-specific content -->
</ng-container>

<!-- Loops -->
<ng-container *ngFor="let cipher of getFilteredCiphers()">
  <!-- Item content -->
</ng-container>

<!-- Template references -->
<ng-template #emptyState>
  <!-- Empty state content -->
</ng-template>
```

### Component Methods

```typescript
selectCipher(id: string): void {
  this.selectedCipherId = id;
}

getSelectedCipher() {
  return this.mockCiphers.find((c) => c.id === this.selectedCipherId);
}

getFilteredCiphers() {
  return this.mockCiphers.filter((cipher) =>
    cipher.name.toLowerCase().includes(this.searchText.toLowerCase())
  );
}
```

## Styling Best Practices

### 1. Use Tailwind Utilities

```html
<!-- ✅ Good -->
<div class="bg-[#1e1e1e] text-[#cccccc] rounded p-4 border border-[#37373d]">

<!-- ❌ Avoid -->
<div style="background-color: #1e1e1e; color: #cccccc;">
```

### 2. Responsive Classes

```html
<!-- ✅ Good -->
<div class="hidden md:flex md:w-64">

<!-- ❌ Avoid -->
<div class="flex w-64">
```

### 3. Hover States

```html
<!-- ✅ Good -->
<button class="hover:bg-[#333333] transition-colors">

<!-- ❌ Avoid -->
<button class="hover:bg-gray-700">
```

## Performance Considerations

### 1. Scrollbar Styling

The dev component includes custom scrollbar styling in SCSS:

```scss
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-thumb {
  background: #37373d;
  border-radius: 4px;

  &:hover {
    background: #4a4a50;
  }
}
```

### 2. Lazy Loading

For production, consider lazy-loading the detail view:

```typescript
@ViewChild('detailView', { read: ViewContainerRef }) detailViewContainer!: ViewContainerRef;

async loadDetailView(itemId: string) {
  const { DetailViewComponent } = await import('./detail-view.component');
  // Load component dynamically
}
```

### 3. Change Detection

Use `OnPush` change detection strategy for better performance:

```typescript
@Component({
  selector: 'app-dev-vault',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DevVaultComponent {
  // ...
}
```

## Testing

### Unit Test Example

```typescript
describe('DevVaultComponent', () => {
  let component: DevVaultComponent;
  let fixture: ComponentFixture<DevVaultComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DevVaultComponent],
      imports: [CommonModule, FormsModule],
    }).compileComponents();

    fixture = TestBed.createComponent(DevVaultComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should filter ciphers by search text', () => {
    component.searchText = 'docker';
    const filtered = component.getFilteredCiphers();
    expect(filtered.length).toBe(1);
    expect(filtered[0].name).toBe('AA PROD dockerhub');
  });

  it('should select cipher and display details', () => {
    component.selectCipher('1');
    expect(component.selectedCipherId).toBe('1');
    expect(component.getSelectedCipher()?.name).toBe('AA PROD dockerhub');
  });
});
```

## Accessibility

### ARIA Labels

```html
<!-- ✅ Good -->
<button aria-label="Copy username">
  <svg aria-hidden="true"><!-- icon --></svg>
</button>

<!-- ❌ Avoid -->
<button>
  <svg><!-- icon --></svg>
</button>
```

### Keyboard Navigation

```typescript
@HostListener('keydown.escape')
closeDetail() {
  this.selectedCipherId = null;
}

@HostListener('keydown.enter', ['$event'])
selectCurrentItem(event: KeyboardEvent) {
  // Handle enter key
}
```

### Focus Management

```html
<button 
  class="focus:outline-none focus:ring-2 focus:ring-[#007acc] focus:ring-offset-2"
>
  Action
</button>
```

## Browser Support

The implementation uses modern CSS features:

- CSS Grid/Flexbox: All modern browsers
- CSS Custom Properties: All modern browsers
- Tailwind CSS: Requires build step
- Angular 20+: Latest versions

## Future Enhancements

1. **Mobile Sidebar Toggle**: Add hamburger menu for mobile
2. **Animations**: Add smooth transitions for detail view slide-in
3. **Drag & Drop**: Implement drag-and-drop for organizing items
4. **Keyboard Shortcuts**: Add keyboard navigation (arrow keys, etc.)
5. **Dark/Light Theme Toggle**: Add theme switcher
6. **Export/Import**: Add bulk actions
7. **Encryption Indicators**: Show encryption status
8. **Sync Status**: Display sync progress

## Troubleshooting

### Issue: Styles not applying

**Solution**: Ensure Tailwind CSS is properly configured and the build includes the component files in the `content` array:

```javascript
// tailwind.config.js
module.exports = {
  content: [
    './src/**/*.{html,ts}',
    './src/app/**/*.{html,ts}',
  ],
}
```

### Issue: ngModel not working

**Solution**: Ensure `FormsModule` is imported in the module:

```typescript
import { FormsModule } from '@angular/forms';

@NgModule({
  imports: [FormsModule],
})
```

### Issue: Responsive classes not working

**Solution**: Ensure Tailwind CSS is properly configured with responsive breakpoints:

```javascript
// tailwind.config.js
module.exports = {
  theme: {
    screens: {
      'sm': '640px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1280px',
    },
  },
}
```

## References

- [Tailwind CSS Documentation](https://tailwindcss.com)
- [Angular Documentation](https://angular.io)
- [Bitwarden Clients Repository](https://github.com/bitwarden/clients)

---

**Created**: January 21, 2026
**Version**: 1.0
**Status**: Ready for Integration
