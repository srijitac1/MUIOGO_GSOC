# Metrics Tracking

This document tracks the effectiveness of the contribution intake framework over time.

## Baseline Metrics (Pre-Framework)

**Date:** March 5, 2026

### PR Metrics
- Total open PRs: 72
- Total open issues: 67
- PRs without issue reference: 17/72 (23.6%)
- Open draft PRs: 7

### Observations
- High PR volume creating maintainer overload
- Significant percentage of PRs missing issue linkage
- No systematic triage process
- Weak enforcement of contribution guidelines

## Monthly Metrics

### How to Collect Metrics

Run the metrics collection script monthly:

```bash
export GITHUB_TOKEN=your_github_token
export GITHUB_REPOSITORY=owner/repo
node scripts/collect-metrics.js
```

The script will output:
- PR link percentage
- Duplicate/low-effort closure rate
- Average time-to-first-review by priority
- Automation closure counts
- Current queue sizes

### March 2026 (Baseline)

**Measurement Period:** February 5 - March 5, 2026

| Metric | Value | Target |
|--------|-------|--------|
| PRs with linked issues | 76.4% | 95%+ |
| Duplicate/low-effort closures | ~15% | <5% |
| Time-to-review (P0) | N/A | <24h |
| Time-to-review (P1) | N/A | <72h |
| Time-to-review (P2) | N/A | <1 week |
| Time-to-review (P3) | N/A | <2 weeks |
| Open issues | 67 | <50 |
| Open PRs | 72 | <30 |

### April 2026

**Measurement Period:** March 5 - April 5, 2026

_To be collected after framework deployment_

| Metric | Value | Change | Target |
|--------|-------|--------|--------|
| PRs with linked issues | TBD | TBD | 95%+ |
| Duplicate/low-effort closures | TBD | TBD | <5% |
| Time-to-review (P0) | TBD | TBD | <24h |
| Time-to-review (P1) | TBD | TBD | <72h |
| Time-to-review (P2) | TBD | TBD | <1 week |
| Time-to-review (P3) | TBD | TBD | <2 weeks |
| Issues closed by automation | TBD | N/A | Track |
| PRs closed by automation | TBD | N/A | Track |
| Open issues | TBD | TBD | <50 |
| Open PRs | TBD | TBD | <30 |

**Notes:**
- [Add observations about framework effectiveness]
- [Note any issues or false positives]
- [Document any adjustments made]

### May 2026

**Measurement Period:** April 5 - May 5, 2026

_Template for future tracking_

| Metric | Value | Change | Target |
|--------|-------|--------|--------|
| PRs with linked issues | TBD | TBD | 95%+ |
| Duplicate/low-effort closures | TBD | TBD | <5% |
| Time-to-review (P0) | TBD | TBD | <24h |
| Time-to-review (P1) | TBD | TBD | <72h |
| Time-to-review (P2) | TBD | TBD | <1 week |
| Time-to-review (P3) | TBD | TBD | <2 weeks |
| Issues closed by automation | TBD | TBD | Track |
| PRs closed by automation | TBD | TBD | Track |
| Open issues | TBD | TBD | <50 |
| Open PRs | TBD | TBD | <30 |

**Notes:**
- [Add observations]

## Success Criteria

The framework is considered successful if:

1. **PR Link Percentage** increases to 95%+ within 3 months
2. **Duplicate/Low-Effort Rate** decreases to <5% within 3 months
3. **Time-to-Review** for P0/P1 items decreases by 30%+ within 3 months
4. **Queue Sizes** (open issues/PRs) decrease by 30%+ within 6 months
5. **Maintainer Feedback** is positive regarding reduced triage load

## Adjustment Triggers

Consider adjusting the framework if:

- **False positive rate** >10% (automation incorrectly blocking valid PRs)
- **PR link percentage** not improving after 2 months
- **Automation closure rate** >20% (too aggressive)
- **Maintainer feedback** indicates increased burden rather than decreased

## Review Schedule

- **Weekly:** Monitor for false positives and automation issues
- **Monthly:** Collect and review metrics, compare to targets
- **Quarterly:** Comprehensive review and framework adjustments

## Historical Data

Store monthly metrics JSON output in this repository:

```
docs/metrics/
  2026-03-baseline.json
  2026-04.json
  2026-05.json
  ...
```

This allows for:
- Trend analysis over time
- Programmatic reporting
- Data visualization
- Historical comparison

---

**Last Updated:** March 2026  
**Next Review:** April 2026
