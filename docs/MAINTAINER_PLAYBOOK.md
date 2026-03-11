# Maintainer Playbook: Contribution Intake Framework

This document provides guidance for maintainers on managing the contribution intake framework.

## Table of Contents

1. [Issue Triage Process](#issue-triage-process)
2. [PR Intake Workflow](#pr-intake-workflow)
3. [Label System](#label-system)
4. [Triage Automation](#triage-automation)
5. [Handling False Positives](#handling-false-positives)

## Issue Triage Process

### When a New Issue is Created

1. **Review the issue** for completeness and clarity
   - Does it have a clear description?
   - Is the track and priority appropriate?
   - Has the contributor researched related work?

2. **Verify track and priority labels**
   - Track labels: `track: cross-platform`, `track: og-onboarding`, `track: integration`
   - Priority labels: `priority: p0`, `priority: p1`, `priority: p2`, `priority: p3`
   - Adjust if needed based on strategic priorities

3. **Check for duplicates**
   - Search existing issues for similar requests
   - If duplicate, close with reference to original issue
   - If related but different, link the issues

4. **Decide if ready for implementation**
   - Is this aligned with project goals?
   - Is the scope clear enough for implementation?
   - Do we have capacity for this work?

5. **Add the `ready-for-pr` label** if approved
   - This signals contributors can start working on it
   - Only issues with this label can have PRs opened against them
   - This prevents unplanned or duplicate work

### Track Label Guidelines

- **track: cross-platform** - Issues related to cross-platform app stability, compatibility, or platform-specific bugs
- **track: og-onboarding** - Issues related to OG (OSeMOSYS Global) onboarding, user experience, or getting started
- **track: integration** - Issues related to OG-CLEWS integration, data exchange, or interoperability

### Priority Label Guidelines

- **priority: p0** - Critical issues blocking core functionality or security vulnerabilities
- **priority: p1** - High priority features/fixes for next sprint
- **priority: p2** - Medium priority items for backlog
- **priority: p3** - Low priority nice-to-haves

## PR Intake Workflow

### Automated Validation

The PR Intake Validation workflow automatically checks:

1. **Issue linkage** - PR must reference an issue using "Fixes #123" or similar
2. **Ready-for-PR label** - Linked issue must have the `ready-for-pr` label
3. **Overlap research** - Contributor must check the box confirming they searched for related work

### Tiny Docs Exemption

Small documentation fixes are exempt from issue linking:
- Title contains: "typo", "fix typo", "docs:", "documentation"
- Only changes .md or .txt files
- Less than 50 lines changed
- Fewer than 5 files changed
- Does NOT include README.md, CONTRIBUTING.md, or SECURITY.md

### When a PR Fails Validation

The workflow will:
- Post a failing status check
- Add a comment explaining what's missing
- Block the PR from merging

**As a maintainer, you should:**
- Review the validation failure
- If legitimate, ask contributor to fix the issues
- If false positive, see [Handling False Positives](#handling-false-positives)

### When a PR Passes Validation

The workflow will:
- Post a passing status check
- Allow the PR to proceed to review

**As a maintainer, you should:**
- Review the code changes
- Verify the linked issue is still relevant
- Check that the implementation matches the issue scope
- Approve or request changes as needed

## Label System

### Workflow Labels

- **ready-for-pr** - Issue has been triaged and approved for implementation
  - Add this after reviewing and approving an issue
  - Only issues with this label can have PRs opened
  
- **needs-info** - Waiting for response from contributor
  - Automatically added by triage automation after inactivity
  - Can be manually added when you need more information
  
- **stale** - No activity for extended period, will be closed soon
  - Automatically added by triage automation
  - Signals the item will be closed if no activity

### Exemption Labels

- **pinned** - Exempt from stale automation
  - Use for important issues that should stay open indefinitely
  - Examples: roadmap items, long-term planning issues
  
- **security** - Exempt from stale automation
  - Use for security-related issues
  - These should never be auto-closed
  
- **blocked** - Exempt from stale automation
  - Use for issues blocked by external dependencies
  - Prevents auto-closure while waiting for unblocking

## Triage Automation

### Issue Stale Progression

1. **60 days of inactivity** → `needs-info` label added
2. **14 more days** (74 total) → `stale` label added
3. **7 more days** (81 total) → Issue closed with comment

### PR Stale Progression

1. **30 days of inactivity** → `needs-info` label added
2. **14 more days** (44 total) → PR closed with comment

### Activity Detection

The automation considers these as activity:
- New comments
- New commits
- Label changes
- Review submissions

### Exemptions

Items with these labels are exempt from automation:
- `pinned`
- `security`
- `blocked`

### Manual Intervention

**To prevent an item from being closed:**
- Add the `pinned` label
- Comment on the item (resets the timer)
- Add the `blocked` label if waiting on external factors

**To reopen a closed item:**
- Comment explaining why it should be reopened
- Reopen the issue/PR manually
- Remove stale labels if present

## Handling False Positives

### PR Validation False Positives

**Scenario: Workflow incorrectly blocks a valid PR**

1. **Verify it's actually a false positive**
   - Check if issue link is present but not detected
   - Check if ready-for-pr label exists but not found
   - Check if it should qualify for tiny docs exemption

2. **Temporary workaround:**
   - As an admin, you can override branch protection to merge
   - Document the override reason in PR comments
   - This should be rare and only for emergencies

3. **Fix the root cause:**
   - If issue reference format not recognized, update workflow regex
   - If exemption criteria too strict, adjust the logic
   - Open an issue to track the workflow improvement

### Triage Automation False Positives

**Scenario: Item incorrectly marked as stale**

1. **Remove the stale labels** (`needs-info`, `stale`)
2. **Add exemption label** if appropriate (`pinned`, `blocked`)
3. **Comment on the item** to explain why it's still active
4. **Consider adjusting automation settings** if this happens frequently

### Reporting Issues

If you encounter persistent false positives:
1. Document the specific case
2. Open an issue with the `automation-failed` label
3. Include PR/issue numbers and what went wrong
4. Tag the automation maintainer

## Branch Protection Override

### When to Override

Branch protection requires:
- PR Intake Validation status check to pass
- At least 1 approving review

**Override only for:**
- Emergency hotfixes
- Critical security patches
- Automation failures blocking valid PRs

### How to Override

1. **As a repository admin**, you can merge despite failing checks
2. **Document the reason** in a PR comment
3. **Create a follow-up issue** if the automation needs fixing

### Audit Trail

All admin overrides are logged in the repository audit log. Review these periodically to ensure overrides are justified.

## Metrics and Monitoring

### Key Metrics to Track

1. **PR link percentage** - % of PRs with linked issues
2. **Duplicate/low-effort closure rate** - % of PRs closed as duplicate or low-effort
3. **Time-to-first-review** - Average time by priority label
4. **Automation closure count** - Issues/PRs closed by automation

### Monthly Review

1. Run the metrics collection script
2. Compare to baseline and previous months
3. Identify trends (improving or degrading)
4. Adjust automation settings if needed

### Success Indicators

- PR link percentage increasing toward 100%
- Duplicate/low-effort closure rate decreasing
- Time-to-first-review decreasing for high-priority items
- Manageable queue sizes (open issues/PRs)

## Questions or Issues?

If you have questions about the intake framework:
- Check this playbook first
- Search existing issues for similar questions
- Open a new issue with the `question` label
- Tag the framework maintainer

---

**Last Updated:** March 2026  
**Framework Version:** 1.0
