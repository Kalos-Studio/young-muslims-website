# Sanity Clean Content Studio

Congratulations, you have now installed the Sanity Content Studio, an open-source real-time content editing environment connected to the Sanity backend.

Now you can do the following things:

- [Read “getting started” in the docs](https://www.sanity.io/docs/introduction/getting-started?utm_source=readme)
- [Join the Sanity community](https://www.sanity.io/community/join?utm_source=readme)
- [Extend and build plugins](https://www.sanity.io/docs/content-studio/extending?utm_source=readme)

## Automatic releases

Pull requests that touch this directory build and validate Studio without publishing.
After merge, Netlify builds the website as usual. The Sanity Studio workflow checks
the version file on youngmuslimswebsite.netlify.app before deploying Studio.
The version is the Git tree ID of this directory, so a later website-only commit
can complete a pending release. Website-only pushes skip the Studio workflow.

If Netlify fails, fix the website deployment first. Then rerun the failed Studio
job in GitHub Actions. A newer Studio revision on main supersedes the older one.
Rotate the repository secret `SANITY_AUTH_TOKEN` using a project token with the
Deploy Studio role. Keep this credential out of the Studio environment files.
