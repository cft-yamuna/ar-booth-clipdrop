# Design Document

## Overview

The background selection page feature will be implemented as a new React component that sits between the photo capture and result pages in the application flow. This component will allow users to choose from five available background images (bg.jpeg, bg1.jpg, bg2.jpg, bg3.jpg, bg4.jpg) before the final image composition occurs.

The design maintains consistency with the existing application's visual style and user experience patterns while adding the new selection functionality.

## Architecture

### Component Structure
```
BackgroundSelectionPage
├── Background thumbnails grid
├── Selection state management
├── Navigation controls (Back/Continue)
└── Processing state display
```

### Data Flow
1. PhotoPage captures image → processes background removal → navigates to BackgroundSelectionPage with processed image data
2. BackgroundSelectionPage displays background options → user selects → combines images → navigates to ResultPage
3. ResultPage displays final combined image (unchanged from current implementation)

### Route Integration
- New route: `/background-selection`
- Updated PhotoPage navigation: `/photo` → `/background-selection` (instead of direct to `/result`)
- BackgroundSelectionPage navigation: `/background-selection` → `/result`

## Components and Interfaces

### BackgroundSelectionPage Component

**Props Interface:**
```javascript
// Receives data via React Router location state
interface LocationState {
  processedImageData: string; // Base64 processed image from PhotoPage
}
```

**State Management:**
```javascript
const [selectedBackground, setSelectedBackground] = useState(null);
const [processing, setProcessing] = useState(false);
const [processingStep, setProcessingStep] = useState("");
```

**Background Options Configuration:**
```javascript
const BACKGROUND_OPTIONS = [
  { id: 'bg', src: '/bg.jpeg', label: 'Background 1' },
  { id: 'bg1', src: '/bg1.jpg', label: 'Background 2' },
  { id: 'bg2', src: '/bg2.jpg', label: 'Background 3' },
  { id: 'bg3', src: '/bg3.jpg', label: 'Background 4' },
  { id: 'bg4', src: '/bg4.jpg', label: 'Background 5' }
];
```

### Updated PhotoPage Component

**Modified Navigation Logic:**
- Remove automatic background combination
- Navigate to `/background-selection` with processed image data
- Pass processed image via location state

**Updated Flow:**
```javascript
// After successful background removal
const processedImageData = `data:image/png;base64,${base64Image}`;
navigate("/background-selection", { 
  state: { processedImageData } 
});
```

### Image Combination Logic

**Moved from PhotoPage to BackgroundSelectionPage:**
- `combineImages()` function
- Canvas manipulation logic
- Error handling for image combination

## Data Models

### Background Option Model
```javascript
interface BackgroundOption {
  id: string;           // Unique identifier
  src: string;          // Image file path
  label: string;        // Display name
  thumbnail?: string;   // Optional thumbnail path (defaults to src)
}
```

### Processing State Model
```javascript
interface ProcessingState {
  isProcessing: boolean;
  step: string;         // Current processing step description
  error?: string;       // Error message if processing fails
}
```

## Error Handling

### Background Loading Errors
- Display placeholder image for failed thumbnail loads
- Show error message if background image fails during combination
- Provide fallback to default background (bg1.jpg) if selected background fails

### Navigation Errors
- Redirect to photo page if no processed image data is available
- Handle browser back button navigation gracefully
- Maintain processing state during navigation

### Image Combination Errors
- Display user-friendly error messages
- Allow retry with same or different background
- Provide option to return to photo capture

## Testing Strategy

### Unit Tests
- Background option rendering
- Selection state management
- Image combination logic
- Error handling scenarios
- Navigation behavior

### Integration Tests
- Full flow from photo capture through background selection to result
- Route parameter passing
- State persistence across navigation
- Error recovery flows

### Visual Tests
- Thumbnail display consistency
- Selection highlighting
- Responsive design across device sizes
- Loading state indicators

### User Experience Tests
- Background selection responsiveness
- Image combination performance
- Error message clarity
- Navigation intuitiveness

## UI/UX Design

### Layout Structure
```
┌─────────────────────────────────────┐
│              Header Area            │
│         "Choose Background"         │
├─────────────────────────────────────┤
│                                     │
│        Background Grid              │
│    [bg1] [bg2] [bg3] [bg4] [bg5]   │
│                                     │
├─────────────────────────────────────┤
│         Action Buttons              │
│      [Back]        [Continue]       │
└─────────────────────────────────────┘
```

### Visual Design Elements
- Consistent with existing app styling (Inter font, color scheme)
- Background thumbnails: 140px × 240px (matching existing preset-container-box styling)
- Selected state: highlighted border (similar to existing button hover states)
- Processing overlay: similar to PhotoPage processing indicators

### Responsive Design
- iPad Pro Portrait: 5 thumbnails in single row
- iPad Pro Landscape: 5 thumbnails in single row with adjusted spacing
- Mobile: 2-3 thumbnails per row with vertical scrolling

### Accessibility
- Keyboard navigation support
- Screen reader friendly labels
- High contrast selection indicators
- Focus management during processing states