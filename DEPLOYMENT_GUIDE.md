# Contribution Intake Framework - Deployment Guide

This guide walks you through deploying the contribution intake framework to your repository.

## Overview

The framework includes:
- **PR Intake Validation** - Automated checks for issue linkage and research
- **Triage Automation** - Automatic stale issue/PR management
- **Issue/PR Templates** - Structured intake forms
- **Label System** - Track, priority, and workflow labels
- **Documentation** - Maintainer playbook and metrics tracking

## Pre-Deployment Checklist

- [ ] Review the [Maintainer Playbook](docs/MAINTAINER_PLAYBOOK.md)
- [ ] Understand the [Branch Protection Setup](docs/BRANCH_PROTECTION_SETUP.md)
- [ ] Review the [Metrics Tracking](docs/METRICS_TRACKING.md) approach
- [ ] Communicate changes to contributors (announcement issue/discussion)

## Deployment Steps

### Step 1: Set Up Labels

1. Go to **Actions** tab in your repository
2. Find the **Setup Labels** workflow
3. Click **Run workflow** → **Run workflow**
4. Wait for completion (creates all required labels)

**Labels created:**
- Track: `track: cross-platform`, `track: og-onboarding`, `track: integration`
- Priority: `priority: p0`, `priority: p1`, `priority: p2`, `priority: p3`
- Workflow: `ready-for-pr`, `needs-info`, `stale`
- Exemption: `pinned`, `security`, `blocked`

### Step 2: Configure Branch Protection

Follow the [Branch Protection Setup Guide](docs/BRANCH_PROTECTION_SETUP.md) to:

1. Enable branch protection on your default branch (main/master)
2. Require the **PR Intake Validation** status check
3. Require at least 1 approving review
4. Allow admin override for emergencies

**Important:** You must open at least one test PR first to make the status check available.

### Step 3: Test the Workflows

#### Test PR Intake Validation

1. **Create a test issue:**
   - Use the new Feature Request template
   - Fill out all fields
   - Submit the issue

2. **Add the ready-for-pr label** to the test issue

3. **Open a test PR:**
   - Reference the issue with "Fixes #123"
   - Check the overlap research checkbox
   - Verify the PR Intake Validation check passes

4. **Test a non-compliant PR:**
   - Open a PR without referencing an issue
   - Verify the check fails
   - Verify a comment is posted with remediation steps

#### Test Triage Automation

The triage automation runs daily at 00:00 UTC. To test immediately:

1. Go to **Actions** tab
2. Find **Triage Automation** workflow
3. Click **Run workflow** → **Run workflow**
4. Check the workflow logs for any errors

### Step 4: Collect Baseline Metrics

Before the framework goes live, collect baseline metrics:

```bash
export GITHUB_TOKEN=your_github_token
export GITHUB_REPOSITORY=owner/repo
node scripts/collect-metrics.js
```

Save the output to `docs/metrics/2026-03-baseline.json` for future comparison.

### Step 5: Announce the Changes

Create an announcement issue or discussion explaining:

1. **Why the framework is being implemented**
   - Reduce maintainer burden
   - Improve contribution quality
   - Focus on strategic priorities

2. **What contributors need to do**
   - Create issues first using the template
   - Wait for `ready-for-pr` label before opening PRs
   - Check the overlap research box
   - Link issues in PR descriptions

3. **What happens if they don't comply**
   - Automated validation will block the PR
   - Clear instructions will be provided to fix issues
   - Tiny docs fixes are exempt

4. **Where to get help**
   - Link to README_INTAKE_FRAMEWORK.md
   - Link to Maintainer Playbook
   - Provide contact for questions

### Step 6: Monitor and Adjust

For the first 2 weeks:

1. **Monitor for false positives**
   - Check PRs blocked by validation
   - Verify blocks are legitimate
   - Adjust validation logic if needed

2. **Collect feedback**
   - Ask contributors about their experience
   - Ask maintainers about triage load
   - Document issues and improvements

3. **Review metrics weekly**
   - Track PR link percentage
   - Monitor duplicate/low-effort closures
   - Check automation closure counts

## Post-Deployment

### Monthly Tasks

1. **Collect metrics** (1st of each month)
   ```bash
   node scripts/collect-metrics.js > docs/metrics/YYYY-MM.json
   ```

2. **Update metrics tracking document**
   - Add new month's data to [Metrics Tracking](docs/METRICS_TRACKING.md)
   - Compare to previous months
   - Note trends and observations

3. **Review automation effectiveness**
   - Check for false positives
   - Verify stale automation is working correctly
   - Adjust timelines if needed

### Quarterly Tasks

1. **Comprehensive framework review**
   - Analyze 3 months of metrics
   - Identify improvement opportunities
   - Gather maintainer and contributor feedback

2. **Update documentation**
   - Refine playbook based on learnings
   - Add FAQ entries for common questions
   - Update exemption criteria if needed

3. **Adjust automation settings**
   - Modify stale timelines if too aggressive/lenient
   - Update validation logic for edge cases
   - Refine label system if needed

## Troubleshooting

### Workflows Not Running

**Issue:** PR Intake Validation doesn't run on PRs

**Solutions:**
- Check that `.github/workflows/pr-intake.yml` exists
- Verify workflow has correct permissions
- Check Actions tab for error messages
- Ensure Actions are enabled in repository settings

### Status Check Not Available for Branch Protection

**Issue:** Can't add "PR Intake Validation" to required checks

**Solutions:**
- Open a test PR to trigger the workflow first
- Wait for workflow to complete
- Refresh branch protection settings page
- Check that workflow name matches exactly

### Labels Not Created

**Issue:** Setup Labels workflow fails

**Solutions:**
- Check workflow has `issues: write` permission
- Verify `.github/labels.json` exists and is valid JSON
- Check Actions logs for specific error
- Manually create labels if needed

### Triage Automation Too Aggressive

**Issue:** Valid issues/PRs being closed as stale

**Solutions:**
- Add `pinned` label to important items
- Adjust timelines in `.github/workflows/triage-automation.yml`
- Add more exemption labels
- Communicate with contributors to stay engaged

### High False Positive Rate

**Issue:** Valid PRs being blocked incorrectly

**Solutions:**
- Review validation logic in `pr-intake.yml`
- Adjust tiny docs exemption criteria
- Update issue reference regex patterns
- Document workarounds in playbook

## Rollback Plan

If the framework causes significant issues:

### Immediate Rollback

1. **Disable workflows:**
   - Rename `.github/workflows/pr-intake.yml` to `pr-intake.yml.disabled`
   - Rename `.github/workflows/triage-automation.yml` to `triage-automation.yml.disabled`

2. **Remove branch protection:**
   - Go to Settings → Branches
   - Delete or edit the branch protection rule
   - Remove PR Intake Validation requirement

3. **Announce rollback:**
   - Post issue explaining the rollback
   - Explain what went wrong
   - Provide timeline for fixes

### Gradual Rollback

1. **Make validation non-blocking:**
   - Remove PR Intake Validation from required checks
   - Keep workflow running for informational purposes
   - Manually enforce requirements

2. **Disable triage automation:**
   - Rename triage workflow to disable it
   - Manually manage stale items

3. **Keep templates and labels:**
   - Templates still provide structure
   - Labels still help with organization
   - No automation enforcement

## Success Metrics

The framework is successful if after 3 months:

- ✅ PR link percentage ≥ 95%
- ✅ Duplicate/low-effort closure rate ≤ 5%
- ✅ Time-to-review for P0/P1 decreased by 30%+
- ✅ Open issue/PR counts decreased by 30%+
- ✅ Maintainer feedback is positive
- ✅ False positive rate < 10%

## Support

For questions or issues:
- Review the [Maintainer Playbook](docs/MAINTAINER_PLAYBOOK.md)
- Check the [README](README_INTAKE_FRAMEWORK.md)
- Open an issue with the `question` label
- Contact the framework maintainer

---

**Framework Version:** 1.0  
**Last Updated:** March 2026
