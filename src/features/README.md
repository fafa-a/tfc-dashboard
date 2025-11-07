# Features Directory

This directory contains feature modules for the TFC Dashboard application.

## Structure

Each feature should be organized in its own directory with the following structure:

```
features/
├── members/          # Member management
├── subscriptions/    # Subscription management
└── payments/         # Payment processing
```

## Guidelines

- Keep feature modules self-contained
- Share common utilities through the root `src/lib` directory
- Use TypeScript for all feature code
- Follow the established patterns for data fetching and state management
