# Technical decisions

- Use react-router-dom 7 with the existing BrowserRouter and declarative Routes; this preserves navigation while applying security fixes.
- Use Zod 4 for form validation; its error option and typed schema composition preserve validation with the patched dependency.