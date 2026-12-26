---
name: ci
description: Preserve the ReactEdge Go continuous integration
  and deployment architecture.
---

# Continuous integration

ReactEdge Go provides a fully configured and tested CI/CD
environment.

## Existing workflows

- Preserve all existing GitHub Actions workflows.
- Do not add, remove or modify build or deployment steps.
- Do not change the package manager or installation commands.
- Do not change the deployment strategy or environment contract.
- Do not modify existing deployment tests.
- Configure project-specific values through environment variables.

## Improvements

Document proposed infrastructure improvements in issues.md.
Do not implement them within a consuming website.

Infrastructure improvements must be implemented centrally
in ReactEdge Go.

# Continuous integration

Include application names, deployment paths, environment variables
and GitHub secrets.
Adjust only the paths but keep the content consistent.