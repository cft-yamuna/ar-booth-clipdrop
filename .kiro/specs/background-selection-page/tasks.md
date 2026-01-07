# Implementation Plan

- [x] 1. Create BackgroundSelectionPage component structure


  - Create new file `src/components/BackgroundSelectionPage.jsx`
  - Implement basic component structure with imports (React, useState, useNavigate, useLocation)
  - Add background options configuration array with all 5 background images
  - Set up initial state management for selectedBackground, processing, and processingStep
  - _Requirements: 1.1, 1.2, 1.3_

- [x] 2. Implement background thumbnail grid display


  - Create thumbnail grid layout using CSS Grid or Flexbox
  - Map through background options to render thumbnail images
  - Add proper image loading with error handling and placeholder fallbacks
  - Implement responsive design for different screen sizes (iPad Pro portrait/landscape)
  - _Requirements: 2.1, 2.2, 2.3, 2.4_

- [x] 3. Add background selection functionality


  - Implement click handlers for background thumbnail selection
  - Add visual feedback for selected background (highlighted border/styling)
  - Ensure only one background can be selected at a time
  - Add selection state persistence during component lifecycle
  - _Requirements: 1.3, 4.2_



- [ ] 4. Create navigation and action buttons
  - Add "Back" button that navigates to photo capture page
  - Add "Continue" button that proceeds with selected background
  - Implement proper button states (disabled when no selection, processing states)
  - Add button styling consistent with existing app design


  - _Requirements: 3.1, 3.2, 3.3, 4.1_

- [ ] 5. Move image combination logic from PhotoPage
  - Extract combineImages function from PhotoPage.jsx
  - Move canvas manipulation and image processing logic to BackgroundSelectionPage


  - Update function to work with selected background instead of default
  - Maintain existing error handling and timeout logic
  - _Requirements: 1.4, 1.5_

- [x] 6. Implement background combination and processing flow


  - Add processing state management during image combination
  - Display progress indicators similar to PhotoPage processing steps
  - Handle successful combination and navigation to ResultPage
  - Implement error handling with user-friendly messages and retry options
  - _Requirements: 4.3, 4.4, 4.5_



- [ ] 7. Update PhotoPage navigation flow
  - Modify PhotoPage.jsx to navigate to background selection instead of result page
  - Remove automatic background combination logic from PhotoPage
  - Update navigation call to pass processed image data via location state


  - Remove unused combineImages and related functions from PhotoPage
  - _Requirements: 1.1_

- [ ] 8. Add new route to App.jsx
  - Import BackgroundSelectionPage component in App.jsx


  - Add new route `/background-selection` to Routes configuration
  - Ensure route is positioned correctly in the routing hierarchy
  - Test route navigation and parameter passing
  - _Requirements: 1.1, 1.5_



- [ ] 9. Add component styling and responsive design
  - Create CSS classes for BackgroundSelectionPage in index.css
  - Implement thumbnail grid styling with proper spacing and sizing
  - Add selection highlight styling and hover effects
  - Implement responsive design for iPad Pro portrait and landscape orientations



  - _Requirements: 2.1, 2.2, 4.1, 4.2_

- [ ] 10. Add error handling and edge cases
  - Handle missing processed image data (redirect to photo page)
  - Implement fallback behavior for failed background image loads
  - Add error recovery options (retry, select different background, return to photo)
  - Handle browser navigation edge cases (back button, direct URL access)
  - _Requirements: 2.4, 3.3, 4.5_

- [ ] 11. Write unit tests for BackgroundSelectionPage
  - Test component rendering with valid processed image data
  - Test background selection state management
  - Test navigation behavior (back to photo, continue to result)
  - Test error handling scenarios (missing data, failed image loads)
  - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5_

- [ ] 12. Write integration tests for updated flow
  - Test complete flow from PhotoPage through BackgroundSelectionPage to ResultPage
  - Test state passing between components via React Router
  - Test image combination with different background selections
  - Test error recovery and navigation edge cases
  - _Requirements: 1.1, 1.4, 1.5, 3.1, 3.2, 3.3_