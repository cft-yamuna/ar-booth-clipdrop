# Design Document

## Overview

This design modifies the PhotoPage component to automatically process captured images with a default background, eliminating the manual preset selection step. The component will capture the photo, remove the background, combine it with the default background, and navigate directly to the result page.

## Architecture

The modified PhotoPage component will follow this simplified flow:
1. User captures photo → Background removal → Image combination → Navigate to result
2. Remove the preset selection UI and related state management
3. Maintain the existing canvas-based image combination logic
4. Use the existing navigation pattern to the result page

## Components and Interfaces

### Modified PhotoPage Component

**State Changes:**
- Remove `showPresets` state (no longer needed)
- Remove `backgroundImage` state (will use constant default)
- Keep `capturedImage`, `processedImage`, and `processing` states

**Constants:**
- `DEFAULT_BACKGROUND_PATH = "/bg.jpeg"` - configurable default background

**Modified Methods:**
- `processBackgroundRemoval()` - after successful background removal, automatically call `combineImages()`
- `handleStartCapture()` - simplified to only handle capture and start processing
- Remove preset selection handlers

### UI Changes

**Removed Elements:**
- Preset selection container and buttons
- "Apply Background" button
- Conditional rendering based on `showPresets`

**Modified Elements:**
- Capture button remains the same
- Processing indicator shows throughout the entire automated process

## Data Models

### Image Processing Flow

```javascript
// Simplified flow data structure
const processingFlow = {
  step: 'capture' | 'removing_background' | 'combining' | 'complete',
  capturedImage: string | null,
  processedImage: string | null,
  error: string | null
}
```

### Default Background Configuration

```javascript
const backgroundConfig = {
  defaultPath: "/bg.jpeg",
  fallbackPath: null // for future extensibility
}
```

## Error Handling

### Background Removal Errors
- Display error message to user
- Reset processing state
- Allow user to retry capture

### Image Combination Errors
- Log error details
- Show user-friendly error message
- Provide retry option

### Missing Default Background
- Graceful fallback or error message
- Log warning for developers

## Testing Strategy

### Unit Tests
- Test automatic flow progression
- Test error handling scenarios
- Test default background path usage
- Mock ClipDrop API responses

### Integration Tests
- Test complete capture-to-result flow
- Test navigation to result page
- Test canvas image combination

### User Experience Tests
- Verify smooth automatic processing
- Confirm appropriate loading states
- Test error recovery flows