# Design Document

## Overview

This design reorganizes the application workflow to prioritize background selection at the start of the user journey. The new flow will be: Background Selection → Photo Capture → Automatic Processing → Result Display. This change eliminates the intermediate background selection step after photo capture and provides a more streamlined user experience.

## Architecture

### Current Flow
1. GreetingPage (/) → PhotoPage (/photo) → BackgroundSelectionPage (/background-selection) → ResultPage (/result)

### New Flow
1. BackgroundSelectionPage (/) → PhotoPage (/photo) → ResultPage (/result)

### State Management Changes
The Redux store will be enhanced to include background selection state:
- Add `selectedBackground` field to store the user's background choice
- Modify existing state management to persist background selection across navigation
- Update reducers to handle background selection actions

## Components and Interfaces

### Modified BackgroundSelectionPage Component
**Purpose**: Serve as the landing page for background selection
**Key Changes**:
- Remove dependency on `processedImageData` from location state
- Update navigation flow to go to `/photo` instead of `/result`
- Store selected background in Redux state instead of local state
- Remove image combination logic (moved to PhotoPage)
- Update UI copy to reflect its new role as the first step

**Props/State**:
- `selectedBackground`: Local state for UI selection
- Redux state: `selectedBackground` for persistence across navigation

### Modified PhotoPage Component
**Purpose**: Handle photo capture and automatic background processing
**Key Changes**:
- Access selected background from Redux state instead of using default
- Combine background removal and background combination into single processing flow
- Navigate directly to `/result` after processing completion
- Add background preview indicator in UI
- Add "Change Background" functionality

**New Methods**:
- `combineWithSelectedBackground()`: Integrate background combination logic from BackgroundSelectionPage
- `handleChangeBackground()`: Navigate back to background selection
- Enhanced `processBackgroundRemoval()`: Include background combination step

### Modified App Component (Routing)
**Route Changes**:
- `/` → BackgroundSelectionPage (was GreetingPage)
- `/photo` → PhotoPage (unchanged)
- `/result` → ResultPage (unchanged)
- Remove `/background-selection` route (functionality moved to root)
- Remove `/name` route (NamePage not used in current flow)

### Redux Store Enhancements
**New State Fields**:
```javascript
{
  selectedBackground: {
    id: string,
    src: string,
    label: string
  } | null
}
```

**New Actions**:
- `setSelectedBackground(background)`: Store background selection
- `clearSelectedBackground()`: Reset background selection

## Data Models

### Background Option Model
```javascript
{
  id: string,           // Unique identifier (e.g., 'bg1', 'bg2')
  src: string,          // Image source path (e.g., '/bg1.jpg')
  label: string         // Display label (e.g., 'Background 1')
}
```

### Redux State Model
```javascript
{
  name: string,
  photo: string | null,
  processedPhoto: string | null,
  presetImage: string | null,
  finalImageUrl: string,
  selectedBackground: BackgroundOption | null  // New field
}
```

## Error Handling

### Background Selection Errors
- **Missing background images**: Display placeholder thumbnails with error indicators
- **Invalid background selection**: Default to fallback background (bg1.jpg)
- **Navigation without selection**: Disable continue button and show selection prompt

### Photo Processing Errors
- **Background removal API failure**: Display error message with retry option
- **Background combination failure**: Fallback to default background processing
- **Missing selected background**: Use default background (bg1.jpg) and log warning

### State Management Errors
- **Redux state corruption**: Initialize with default values and log error
- **Navigation state loss**: Redirect to background selection page to restart flow

## Testing Strategy

### Unit Tests
- **BackgroundSelectionPage**: Test background selection, state updates, navigation
- **PhotoPage**: Test photo capture, background processing, state integration
- **Redux actions/reducers**: Test background selection state management
- **Image processing utilities**: Test background combination logic

### Integration Tests
- **Complete workflow**: Test full flow from background selection to result
- **Navigation flow**: Test proper state persistence across page transitions
- **Error scenarios**: Test error handling and recovery mechanisms
- **State synchronization**: Test Redux state updates across components

### User Acceptance Tests
- **Background selection UX**: Verify intuitive selection and visual feedback
- **Photo capture flow**: Verify smooth transition and processing indicators
- **Error recovery**: Verify graceful error handling and user guidance
- **Performance**: Verify acceptable loading and processing times

## Implementation Considerations

### Performance Optimizations
- **Background image preloading**: Preload background thumbnails for faster display
- **State persistence**: Use Redux persist for background selection across sessions
- **Image processing**: Maintain existing canvas-based processing for performance

### User Experience Enhancements
- **Background preview**: Show selected background indicator on photo page
- **Progress indicators**: Maintain existing processing step indicators
- **Responsive design**: Ensure background selection works on all device sizes

### Backward Compatibility
- **URL handling**: Redirect old routes appropriately
- **State migration**: Handle existing Redux state gracefully
- **Error fallbacks**: Provide sensible defaults for missing data

### Security Considerations
- **Image processing**: Maintain existing security measures for image handling
- **API integration**: Keep existing ClipDrop API security practices
- **State validation**: Validate background selection data before processing