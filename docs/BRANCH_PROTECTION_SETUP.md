# Branch Protection Setup Guide

This document explains how to configure branch protection rules for the contribution intake framework.

## Required Configuration

Branch protection must be configured on the default branch (usually `main` or `master`) to enforce the intake framework requirements.

## Setup Instructions

### Option 1: Via GitHub Web UI

1. Go to your repository on GitHub
2. Click **Settings** → **Branches**
3. Under "Branch protection rules", click **Add rule**
4. Configure the following:

#### Branch name pattern
```
main
```
(or your default branch name)

#### Protection Settings

**Require a pull request before merging:**
- ✅ Enable this option
- **Required approvals:** 1
- ✅ Dismiss stale pull request approvals when new commits are pushed

**Require status checks to pass before merging:**
- ✅ Enable this option
- ✅ Require branches to be up to date before merging
- **Required status checks:**
  - Search for and add: `PR Intake Validation`
  - This check is created by the `.github/workflows/pr-intake.yml` workflow

**Do not allow bypassing the above settings:**
- ⬜ Leave this UNCHECKED
- This allows repository admins to override in emergencies

5. Click **Create** or **Save changes**

### Option 2: Via GitHub API

You can also configure branch protection using the GitHub API or CLI:

```bash
# Using GitHub CLI
gh api repos/{owner}/{repo}/branches/main/protection \
  --method PUT \
  --field required_status_checks[strict]=true \
  --field required_status_checks[contexts][]=PR Intake Validation \
  --field required_pull_request_reviews[required_approving_review_count]=1 \
  --field required_pull_request_reviews[dismiss_stale_reviews]=true \
  --field enforce_admins=false
```

Replace `{owner}` and `{repo}` with your repository details.

### Option 3: Via Terraform (Infrastructure as Code)

```hcl
resource "github_branch_protection" "main" {
  repository_id = github_repository.repo.node_id
  pattern       = "main"

  required_status_checks {
    strict   = true
    contexts = ["PR Intake Validation"]
  }

  required_pull_request_reviews {
    required_approving_review_count = 1
    dismiss_stale_reviews          = true
  }

  enforce_admins = false
}
```

## Verification

After setting up branch protection:

1. **Test with a compliant PR:**
   - Create a test issue
   - Add the `ready-for-pr` label to it
   - Open a PR that references the issue
   - Check the overlap research checkbox
   - Verify the PR Intake Validation check passes

2. **Test with a non-compliant PR:**
   - Open a PR without referencing an issue
   - Verify the PR Intake Validation check fails
   - Verify you cannot merge the PR
   - Verify a comment is posted explaining the failure

3. **Test admin override:**
   - As a repository admin, verify you can still merge despite failing checks
   - This is important for emergency hotfixes

## Troubleshooting

### Status check not appearing

If the "PR Intake Validation" status check doesn't appear:

1. Verify the workflow file exists at `.github/workflows/pr-intake.yml`
2. Check that the workflow has run at least once (open a test PR)
3. Check the Actions tab for any workflow errors
4. Ensure the workflow has the correct permissions

### Cannot add status check to branch protection

The status check must exist before you can add it to branch protection:

1. Open a test PR to trigger the workflow
2. Wait for the workflow to complete
3. The status check will now be available in branch protection settings

### Admin override not working

If admins cannot override branch protection:

1. Check that "Do not allow bypassing the above settings" is UNCHECKED
2. Verify you have admin permissions on the repository
3. Check repository settings → Actions → General → Workflow permissions

## Maintenance

### Updating Protection Rules

If you need to modify branch protection:

1. Go to Settings → Branches
2. Click **Edit** on the existing rule
3. Make your changes
4. Click **Save changes**

### Removing Protection (Not Recommended)

To remove branch protection:

1. Go to Settings → Branches
2. Click **Delete** on the rule
3. Confirm deletion

**Warning:** Removing branch protection will disable the intake framework enforcement.

## Related Documentation

- [Maintainer Playbook](./MAINTAINER_PLAYBOOK.md) - How to manage the intake framework
- [GitHub Branch Protection Docs](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches)

---

**Last Updated:** March 2026
