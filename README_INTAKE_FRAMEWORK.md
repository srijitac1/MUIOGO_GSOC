# Contribution Intake Framework

This repository uses an automated contribution intake framework to maintain code quality and reduce maintainer burden.

## For Contributors

### Opening an Issue

1. **Use the issue template** - Select "Feature Request" when creating a new issue
2. **Fill out all required fields:**
   - Description of the feature/fix
   - Strategic track (Cross-Platform, OG Onboarding, Integration)
   - Priority level
   - Related work (search for similar issues/PRs first)
3. **Wait for triage** - Maintainers will review and add the `ready-for-pr` label if approved

### Opening a Pull Request

1. **Issue first** - Create or find an issue with the `ready-for-pr` label
2. **Use the PR template** - Fill out all required sections
3. **Link your issue** - Use "Fixes #123" in the PR description
4. **Check the overlap research box** - Confirm you've searched for related work
5. **List related issues/PRs** - Document any related work you found

### Automated Validation

Your PR will be automatically checked for:
- ✅ Links to an issue with `ready-for-pr` label
- ✅ Overlap research checkbox is checked
- ✅ Related work is documented

If validation fails, you'll receive a comment explaining what needs to be fixed.

### Tiny Docs Exemption

Small documentation fixes are exempt from issue linking:
- Title contains "typo", "fix typo", or "docs:"
- Only changes .md or .txt files
- Less than 50 lines changed
- Fewer than 5 files changed
- Doesn't include README.md, CONTRIBUTING.md, or SECURITY.md

## For Maintainers

### Quick Start

1. **Set up labels** - Run the label setup workflow manually
2. **Configure branch protection** - See [Branch Protection Setup](docs/BRANCH_PROTECTION_SETUP.md)
3. **Review the playbook** - Read [Maintainer Playbook](docs/MAINTAINER_PLAYBOOK.md)

### Triage Process

1. **Review new issues** - Check completeness and alignment with project goals
2. **Add `ready-for-pr` label** - Signal the issue is approved for implementation
3. **Adjust track/priority labels** - Ensure proper categorization
4. **Monitor automation** - Check for false positives and adjust as needed

### Key Workflows

- **PR Intake Validation** - Runs on every PR, validates compliance
- **Triage Automation** - Runs daily, manages stale issues/PRs
- **Setup Labels** - Manual workflow to create/update labels

### Documentation

- [Maintainer Playbook](docs/MAINTAINER_PLAYBOOK.md) - Complete guide for maintainers
- [Branch Protection Setup](docs/BRANCH_PROTECTION_SETUP.md) - How to configure enforcement
- [Metrics Tracking](docs/METRICS_TRACKING.md) - Framework effectiveness metrics

## Framework Components

### Workflows

- `.github/workflows/pr-intake.yml` - PR validation automation
- `.github/workflows/triage-automation.yml` - Stale issue/PR management
- `.github/workflows/setup-labels.yml` - Label creation/update

### Templates

- `.github/ISSUE_TEMPLATE/feature_request.yml` - Structured issue form
- `.github/pull_request_template.md` - PR template with required sections

### Labels

**Track Labels:**
- `track: cross-platform` - Cross-platform stability work
- `track: og-onboarding` - OG onboarding improvements
- `track: integration` - OG-CLEWS integration

**Priority Labels:**
- `priority: p0` - Critical
- `priority: p1` - High
- `priority: p2` - Medium
- `priority: p3` - Low

**Workflow Labels:**
- `ready-for-pr` - Issue approved for implementation
- `needs-info` - Waiting for response
- `stale` - No activity, will be closed soon

**Exemption Labels:**
- `pinned` - Exempt from stale automation
- `security` - Security issue, exempt from automation
- `blocked` - Blocked by external dependency

## Metrics

We track framework effectiveness monthly:
- PR link percentage (target: 95%+)
- Duplicate/low-effort closure rate (target: <5%)
- Time-to-first-review by priority
- Automation closure counts
- Queue sizes (open issues/PRs)

See [Metrics Tracking](docs/METRICS_TRACKING.md) for details.

## Troubleshooting

### My PR is blocked but shouldn't be

1. Check that your issue has the `ready-for-pr` label
2. Verify you've checked the overlap research checkbox
3. Ensure your issue reference is in the correct format ("Fixes #123")
4. If it's a tiny docs fix, verify it meets exemption criteria

### My issue was closed as stale

Issues are closed after:
- 60 days of inactivity → `needs-info` label added
- 14 more days → `stale` label added
- 7 more days → Issue closed

To prevent closure:
- Comment on the issue to show continued interest
- Ask a maintainer to add the `pinned` label

### I need help

- Check the [Maintainer Playbook](docs/MAINTAINER_PLAYBOOK.md)
- Search existing issues for similar questions
- Open a new issue with the `question` label
- Tag a maintainer for assistance

## Framework Goals

This framework aims to:
1. **Reduce maintainer burden** - Automate validation and triage
2. **Improve contribution quality** - Ensure all work is planned and researched
3. **Focus on priorities** - Direct attention to strategic tracks
4. **Maintain healthy queues** - Automatically manage stale items
5. **Provide transparency** - Clear process and expectations

## Version

**Framework Version:** 1.0  
**Last Updated:** March 2026

## License

This framework is part of the repository and follows the same license.
