# Design Document

## Overview

The landscape layout fix for ResultPage involves restructuring the CSS layout to create a two-column design for landscape iPad Pro devices. The design leverages CSS Flexbox to create a responsive layout that positions the combined image on the left and the interactive elements (QR code and Home button) on the right in a vertical stack.

## Architecture

The solution modifies the existing CSS media queries for iPad Pro landscape orientation (1366px width) to implement a horizontal layout instead of the current vertical layout. The approach maintains backward compatibility with existing portrait and mobile layouts.

### Current Layout Structure
```
.result-page (flex-column)
├── .image-container
│   └── .combined-image
└── .bottom-container (flex-row)
    ├── .qr-code-container
    └── .home-button
```

### New Landscape Layout Structure
```
.result-page (flex-row for landscape)
├── .image-container (left side)
│   └── .combined-image
└── .bottom-container (flex-column for landscape)
    ├── .qr-code-container
    └── .home-button
```

## Components and Interfaces

### CSS Media Query Modifications

The design targets the existing iPad Pro landscape media query:
```css
@media screen and (min-width: 1366px) and (orientation: landscape),
       screen and (width: 1366px) and (height: 1024px),
       screen and (min-width: 1200px) and (max-height: 1024px) and (orientation: landscape)
```

### Layout Changes

1. **Result Page Container**
   - Change `flex-direction` from `column` to `row`
   - Adjust `justify-content` and `align-items` for horizontal layout
   - Maintain proper spacing with `gap` property

2. **Image Container**
   - Position on the left side
   - Remove top margin that was used for vertical centering
   - Maintain responsive image sizing

3. **Bottom Container**
   - Change from horizontal (`flex-row`) to vertical (`flex-column`) layout
   - Position on the right side
   - Stack QR code above Home button
   - Center-align elements within the container

## Data Models

No data model changes are required. The component continues to receive the same props:
- `combinedImage`: Base64 encoded image data
- `imageUrl`: Public URL for QR code generation

## Error Handling

The design maintains existing error handling patterns:
- Image loading errors continue to display fallback messages
- Upload status messages remain in their current positions
- Responsive breakpoints ensure graceful degradation

## Testing Strategy

### Visual Testing
1. Test layout on iPad Pro 12.9" in landscape orientation (1366x1024)
2. Verify image positioning and sizing on the left side
3. Confirm QR code and button stacking on the right side
4. Test orientation changes between portrait and landscape

### Responsive Testing
1. Verify portrait layout remains unchanged
2. Test mobile responsiveness is preserved
3. Validate smooth transitions between breakpoints
4. Check edge cases around the 1366px breakpoint

### Cross-browser Testing
1. Test on Safari (primary iPad browser)
2. Verify Chrome compatibility
3. Check Firefox rendering
4. Validate WebKit-based browsers

### Component Integration Testing
1. Verify QR code generation and display in new layout
2. Test Home button functionality and positioning
3. Confirm image upload and display workflow
4. Validate navigation flow from previous pages