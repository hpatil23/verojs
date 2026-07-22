# Changesets

This directory is managed by [Changesets](https://github.com/changesets/changesets).

When you make a change to any published package under `packages/*`, run:

```
npx changeset
```

and follow the prompts to describe the change and pick a semver bump
(patch/minor/major) for each affected package. Commit the generated
`.changeset/*.md` file together with your code changes -- CI will use it to
version and publish the package(s) on merge to `main`.
