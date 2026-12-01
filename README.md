# Certification collection

A static, filterable collection of GitHub, Microsoft, and AWS certifications.

Open `index.html` in a browser, or serve this directory with any static file server. No build step is required.

To update the collection, edit the `credentials` array in `script.js` and add certificate images under `images/`. Dates use `YYYY-MM-DD`; leave an expiration or verification link out if it is unknown. Use `expires: null` for a credential that does not expire.

An optional `examNotice` image adds a separate preview button to a credential. Remove sensitive details from any image before adding it.

The site uses relative asset paths and can be deployed from the repository root with GitHub Pages. Deployment is not configured in this repository yet.
