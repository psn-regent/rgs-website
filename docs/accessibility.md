# Accessibility review

The design target is [WCAG 2.2 Level AAA](https://www.w3.org/TR/WCAG22/). This is a review plan, not a conformance claim. [W3C evaluation guidance](https://www.w3.org/WAI/test-evaluate/) explains the role of human evaluation.

## Repeatable checks

Follow [the handbook test guide](handbook.md#14-test-a-change-before-release). The Playwright suite uses axe-core for selected A, AA and AAA rules on public pages and selected interactive states. It also checks headings, titles, mobile navigation, reduced motion, skip links, reflow and the absence of retired staff routes. These checks cover a subset of the success criteria.

## Manual assessment before release

- Test with keyboard only, screen magnification, Windows high contrast, NVDA with Firefox or Chrome and VoiceOver with Safari on iOS. Review heading order, landmarks, link names, form errors, focus return, menus, contact drafts, expandable answers and slide announcements.
- Verify contrast across gradients, buttons, form states, thin icons, focus indicators and text selections. Inspect all pointer targets and inline exceptions. Test zoom to 200% and 400%, text spacing overrides, portrait and landscape views, pinch zoom and reading preferences after a reload.
- Check readability, unfamiliar terminology and abbreviations with people who work outside education technology. Provide simpler alternatives or definitions wherever the assessment requires them.
- Check reduced motion from first paint, both as an operating system preference and a site preference. All essential tasks should work without dragging, hovering, pointing precisely or waiting for an animation.
- Exercise published and withdrawn content, empty vacancies, unavailable feeds, a blocked challenge, retry and draft recovery. Coordinate staff-side publication checks with the separate EmpSure team.
- Record each applicable success criterion, evidence, test environment, outstanding barriers and remediation. Recheck after changes to templates, uploaded content, hosting or integrations.
