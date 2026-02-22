# Practice 11: Guide Navigation Sidebar

## Scenario
You're building the navigation sidebar for Brite's benefits guides. The sidebar shows all sections and pages within the guide, tracks which pages have been viewed, and allows users to jump between sections.

## Your Task
Complete the `GuideNavigation` component to:

1. **Render sections and pages** - Display the guide's table of contents
2. **Handle navigation** - Clicking a page updates the current page
3. **Show current location** - Highlight the currently active page
4. **Track viewed pages** - Mark pages as "viewed" when visited
5. **Show progress** - Display completion percentage based on viewed pages

## Data Structure
```typescript
type GuidePage = {
  id: string;
  title: string;
  slug: string;
};

type GuideSection = {
  id: string;
  title: string;
  icon?: string;
  pages: GuidePage[];
};

type Guide = {
  id: string;
  title: string;
  companyName: string;
  sections: GuideSection[];
};
```

## Acceptance Criteria
- [ ] All sections render with their titles
- [ ] Each section shows its pages as a nested list
- [ ] Clicking a page calls the onNavigate callback with the page
- [ ] Current page is visually highlighted
- [ ] Viewed pages show a checkmark or different styling
- [ ] Progress shows "X of Y pages viewed" or percentage
- [ ] Sections can optionally collapse/expand (bonus)

## Time Estimate
~45 minutes
# brite-practice-11
