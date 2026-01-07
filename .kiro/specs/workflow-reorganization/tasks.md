# Implementation Plan

- [x] 1. Enhance Redux store for background selection state


  - Add selectedBackground field to Redux state schema
  - Create setSelectedBackground and clearSelectedBackground actions in appSlice
  - Update initial state to include selectedBackground as null
  - _Requirements: 1.5, 2.1_



- [ ] 2. Update routing configuration
  - Modify App.jsx to route root path (/) to BackgroundSelectionPage instead of GreetingPage
  - Remove /background-selection route since functionality moves to root


  - Update any hardcoded navigation paths in components
  - _Requirements: 1.1_

- [ ] 3. Refactor BackgroundSelectionPage for new workflow position
  - Remove dependency on processedImageData from location state
  - Connect component to Redux store to dispatch selectedBackground actions


  - Update navigation to go to /photo instead of /result after selection
  - Remove image combination logic (combineImages function and canvas operations)
  - Update UI text and styling to reflect its role as the first step
  - _Requirements: 1.1, 1.2, 1.3, 1.4, 4.1, 4.2, 4.3, 4.4, 4.6_



- [ ] 4. Modify PhotoPage to integrate background processing
  - Connect PhotoPage to Redux store to access selectedBackground state
  - Move image combination logic from BackgroundSelectionPage to PhotoPage
  - Update processBackgroundRemoval to include background combination step
  - Modify navigation to go directly to /result after processing completion


  - _Requirements: 2.1, 2.2, 2.3, 2.4_

- [ ] 5. Add background preview and change functionality to PhotoPage
  - Display small preview or indicator of currently selected background
  - Add "Change Background" button or link in PhotoPage UI


  - Implement handleChangeBackground function to navigate back to root
  - Ensure selected background state persists when returning from background selection
  - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5_

- [x] 6. Implement error handling for new workflow



  - Add fallback to default background (bg1.jpg) when selectedBackground is null
  - Handle navigation errors between background selection and photo capture
  - Add error recovery mechanisms for lost background selection state
  - Implement proper error logging for debugging workflow issues
  - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5_

- [ ] 7. Update component styling and UI elements
  - Modify BackgroundSelectionPage CSS classes and layout for landing page role
  - Update PhotoPage to accommodate background preview and change button
  - Ensure responsive design works with new component layouts
  - Update button text and labels to reflect new workflow steps
  - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5_

- [ ] 8. Create comprehensive tests for workflow changes
  - Write unit tests for new Redux actions and reducers
  - Create integration tests for complete workflow from background selection to result
  - Test error scenarios and recovery mechanisms
  - Verify state persistence across navigation
  - Test backward compatibility and URL handling
  - _Requirements: All requirements validation_