# Requirements Document

## Introduction

This feature involves changing the entire application font from the current Inter font (loaded from Google Fonts) to the locally available Gentona font family. The application currently uses Inter as the primary font, but we want to replace it with Gentona-Light.otf and Gentona-SemiBold.otf files that are already available in the public directory.

## Requirements

### Requirement 1

**User Story:** As a user, I want the application to use the Gentona font family instead of Inter, so that the visual design matches the intended brand typography.

#### Acceptance Criteria

1. WHEN the application loads THEN all text SHALL be displayed using the Gentona font family
2. WHEN Gentona fonts fail to load THEN the system SHALL fallback to appropriate system fonts
3. WHEN different font weights are needed THEN the system SHALL use Gentona-Light for normal text and Gentona-SemiBold for bold text

### Requirement 2

**User Story:** As a developer, I want the font files to be properly loaded and referenced, so that the application can use them reliably across all components.

#### Acceptance Criteria

1. WHEN the CSS is processed THEN the @font-face declarations SHALL properly reference the local Gentona font files
2. WHEN the application starts THEN the font files SHALL be loaded from the public directory
3. WHEN font-family is specified THEN it SHALL use "Gentona" as the primary font with appropriate fallbacks

### Requirement 3

**User Story:** As a user, I want consistent typography across all application components, so that the visual experience is cohesive.

#### Acceptance Criteria

1. WHEN viewing any page or component THEN all text elements SHALL use the Gentona font family
2. WHEN text requires different weights THEN the appropriate Gentona variant SHALL be applied
3. WHEN responsive styles are applied THEN the font family SHALL remain consistent across all breakpoints

### Requirement 4

**User Story:** As a developer, I want to remove the Google Fonts dependency, so that the application loads faster and doesn't rely on external font services.

#### Acceptance Criteria

1. WHEN the CSS is updated THEN the Google Fonts import SHALL be removed
2. WHEN the application loads THEN it SHALL NOT make requests to fonts.googleapis.com
3. WHEN fonts are needed THEN they SHALL be served from the local public directory