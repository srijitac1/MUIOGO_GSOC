#!/usr/bin/env node

/**
 * Contribution Intake Framework - Metrics Collection Script
 * 
 * This script collects metrics about PR intake compliance and triage effectiveness.
 * Run monthly to track framework performance over time.
 * 
 * Usage:
 *   node scripts/collect-metrics.js
 * 
 * Requirements:
 *   - Node.js 18+
 *   - GITHUB_TOKEN environment variable with repo access
 */

const https = require('https');

const GITHUB_TOKEN = process.env.GITHUB_TOKEN;
const REPO_OWNER = process.env.GITHUB_REPOSITORY?.split('/')[0] || 'owner';
const REPO_NAME = process.env.GITHUB_REPOSITORY?.split('/')[1] || 'repo';

if (!GITHUB_TOKEN) {
  console.error('Error: GITHUB_TOKEN environment variable is required');
  process.exit(1);
}

// GitHub API helper
async function githubAPI(path, method = 'GET') {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'api.github.com',
      path: path,
      method: method,
      headers: {
        'Authorization': `Bearer ${GITHUB_TOKEN}`,
        'User-Agent': 'Contribution-Intake-Metrics',
        'Accept': 'application/vnd.github+json'
      }
    };

    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          resolve(JSON.parse(data));
        } else {
          reject(new Error(`GitHub API error: ${res.statusCode} ${data}`));
        }
      });
    });

    req.on('error', reject);
    req.end();
  });
}

// Extract issue references from PR body
function extractIssueReferences(text) {
  if (!text) return [];
  
  const patterns = [
    /#(\d+)/g,
    /(?:fixes|closes|resolves|fix|close|resolve)\s+#(\d+)/gi,
    /github\.com\/[^\/]+\/[^\/]+\/issues\/(\d+)/g
  ];
  
  const issues = new Set();
  for (const pattern of patterns) {
    const matches = text.matchAll(pattern);
    for (const match of matches) {
      issues.add(parseInt(match[1]));
    }
  }
  
  return Array.from(issues);
}

// Calculate time difference in hours
function hoursBetween(date1, date2) {
  return Math.abs(new Date(date2) - new Date(date1)) / (1000 * 60 * 60);
}

async function collectMetrics() {
  console.log('Collecting metrics for contribution intake framework...\n');
  
  const now = new Date();
  const thirtyDaysAgo = new Date(now - 30 * 24 * 60 * 60 * 1000);
  
  // Fetch recent PRs
  console.log('Fetching pull requests...');
  const prs = await githubAPI(`/repos/${REPO_OWNER}/${REPO_NAME}/pulls?state=all&per_page=100`);
  
  // Fetch recent issues
  console.log('Fetching issues...');
  const issues = await githubAPI(`/repos/${REPO_OWNER}/${REPO_NAME}/issues?state=all&per_page=100`);
  
  // Filter to last 30 days
  const recentPRs = prs.filter(pr => new Date(pr.created_at) > thirtyDaysAgo);
  const recentIssues = issues.filter(issue => 
    !issue.pull_request && new Date(issue.created_at) > thirtyDaysAgo
  );
  
  // Metric 1: PR link percentage
  let prsWithLinkedIssues = 0;
  for (const pr of recentPRs) {
    const linkedIssues = extractIssueReferences(pr.body);
    if (linkedIssues.length > 0) {
      prsWithLinkedIssues++;
    }
  }
  
  const prLinkPercentage = recentPRs.length > 0 
    ? (prsWithLinkedIssues / recentPRs.length * 100).toFixed(1)
    : 0;
  
  // Metric 2: PRs closed as duplicate or low-effort
  const closedPRs = recentPRs.filter(pr => pr.state === 'closed' && !pr.merged_at);
  let duplicateOrLowEffort = 0;
  
  for (const pr of closedPRs) {
    try {
      const comments = await githubAPI(`/repos/${REPO_OWNER}/${REPO_NAME}/issues/${pr.number}/comments`);
      const hasDuplicateLabel = pr.labels.some(l => 
        l.name.toLowerCase().includes('duplicate') || 
        l.name.toLowerCase().includes('wontfix')
      );
      const hasAutomationComment = comments.some(c => 
        c.body.includes('PR Intake Validation Failed') ||
        c.body.includes('duplicate') ||
        c.body.includes('low effort')
      );
      
      if (hasDuplicateLabel || hasAutomationComment) {
        duplicateOrLowEffort++;
      }
    } catch (error) {
      // Skip if can't fetch comments
    }
  }
  
  const qualityIssuePercentage = closedPRs.length > 0
    ? (duplicateOrLowEffort / closedPRs.length * 100).toFixed(1)
    : 0;
  
  // Metric 3: Time to first review by priority
  const timeToReviewByPriority = {
    'priority: p0': [],
    'priority: p1': [],
    'priority: p2': [],
    'priority: p3': []
  };
  
  for (const pr of recentPRs) {
    if (pr.state === 'closed' || pr.merged_at) {
      try {
        const reviews = await githubAPI(`/repos/${REPO_OWNER}/${REPO_NAME}/pulls/${pr.number}/reviews`);
        if (reviews.length > 0) {
          const firstReview = reviews[0];
          const timeToReview = hoursBetween(pr.created_at, firstReview.submitted_at);
          
          // Find priority label
          for (const label of pr.labels) {
            if (label.name.startsWith('priority:')) {
              if (timeToReviewByPriority[label.name]) {
                timeToReviewByPriority[label.name].push(timeToReview);
              }
              break;
            }
          }
        }
      } catch (error) {
        // Skip if can't fetch reviews
      }
    }
  }
  
  // Calculate averages
  const avgTimeToReview = {};
  for (const [priority, times] of Object.entries(timeToReviewByPriority)) {
    if (times.length > 0) {
      const avg = times.reduce((a, b) => a + b, 0) / times.length;
      avgTimeToReview[priority] = avg.toFixed(1);
    } else {
      avgTimeToReview[priority] = 'N/A';
    }
  }
  
  // Metric 4: Automation closures
  let issuesClosedByAutomation = 0;
  let prsClosedByAutomation = 0;
  
  for (const issue of recentIssues) {
    if (issue.state === 'closed') {
      try {
        const comments = await githubAPI(`/repos/${REPO_OWNER}/${REPO_NAME}/issues/${issue.number}/comments`);
        const hasAutomationClose = comments.some(c => 
          c.user.login === 'github-actions[bot]' &&
          c.body.includes('automatically closed due to inactivity')
        );
        if (hasAutomationClose) {
          issuesClosedByAutomation++;
        }
      } catch (error) {
        // Skip if can't fetch comments
      }
    }
  }
  
  for (const pr of closedPRs) {
    try {
      const comments = await githubAPI(`/repos/${REPO_OWNER}/${REPO_NAME}/issues/${pr.number}/comments`);
      const hasAutomationClose = comments.some(c => 
        c.user.login === 'github-actions[bot]' &&
        c.body.includes('automatically closed due to inactivity')
      );
      if (hasAutomationClose) {
        prsClosedByAutomation++;
      }
    } catch (error) {
      // Skip if can't fetch comments
    }
  }
  
  // Current queue sizes
  const openIssues = issues.filter(i => !i.pull_request && i.state === 'open').length;
  const openPRs = prs.filter(pr => pr.state === 'open').length;
  const readyForPRIssues = issues.filter(i => 
    !i.pull_request && 
    i.state === 'open' && 
    i.labels.some(l => l.name === 'ready-for-pr')
  ).length;
  
  // Output results
  console.log('\n=== Contribution Intake Framework Metrics ===\n');
  console.log(`Measurement Period: ${thirtyDaysAgo.toISOString().split('T')[0]} to ${now.toISOString().split('T')[0]}`);
  console.log(`Repository: ${REPO_OWNER}/${REPO_NAME}\n`);
  
  console.log('PR Metrics:');
  console.log(`  Total PRs opened (last 30 days): ${recentPRs.length}`);
  console.log(`  PRs with linked issues: ${prsWithLinkedIssues} (${prLinkPercentage}%)`);
  console.log(`  PRs closed (not merged): ${closedPRs.length}`);
  console.log(`  PRs closed as duplicate/low-effort: ${duplicateOrLowEffort} (${qualityIssuePercentage}%)\n`);
  
  console.log('Review Time Metrics (hours):');
  console.log(`  P0 (Critical): ${avgTimeToReview['priority: p0']}`);
  console.log(`  P1 (High): ${avgTimeToReview['priority: p1']}`);
  console.log(`  P2 (Medium): ${avgTimeToReview['priority: p2']}`);
  console.log(`  P3 (Low): ${avgTimeToReview['priority: p3']}\n`);
  
  console.log('Automation Metrics:');
  console.log(`  Issues closed by automation: ${issuesClosedByAutomation}`);
  console.log(`  PRs closed by automation: ${prsClosedByAutomation}\n`);
  
  console.log('Queue Health:');
  console.log(`  Open issues: ${openIssues}`);
  console.log(`  Open PRs: ${openPRs}`);
  console.log(`  Issues with ready-for-pr label: ${readyForPRIssues}\n`);
  
  // Output as JSON for programmatic use
  const metricsData = {
    measurement_period: {
      start_date: thirtyDaysAgo.toISOString(),
      end_date: now.toISOString()
    },
    pr_metrics: {
      total_prs_opened: recentPRs.length,
      prs_with_linked_issues: prsWithLinkedIssues,
      prs_with_linked_issues_percentage: parseFloat(prLinkPercentage),
      prs_closed_not_merged: closedPRs.length,
      prs_closed_quality_issues: duplicateOrLowEffort,
      prs_closed_quality_issues_percentage: parseFloat(qualityIssuePercentage)
    },
    review_time_metrics: avgTimeToReview,
    automation_metrics: {
      issues_closed_by_automation: issuesClosedByAutomation,
      prs_closed_by_automation: prsClosedByAutomation
    },
    queue_health: {
      open_issues: openIssues,
      open_prs: openPRs,
      issues_with_ready_label: readyForPRIssues
    }
  };
  
  console.log('=== JSON Output ===\n');
  console.log(JSON.stringify(metricsData, null, 2));
}

// Run metrics collection
collectMetrics().catch(error => {
  console.error('Error collecting metrics:', error.message);
  process.exit(1);
});
