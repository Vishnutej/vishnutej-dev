# Your content lives here

Everything on the site that is *about you* is in this folder as plain JSON.
**Edit these files — you never need to touch the app code.**

When you change a file, it is checked automatically when the site builds (and
while running `npm run dev`). If something is wrong, the build stops and tells
you the exact file and field, e.g.:

```
❌ Invalid content in content/timeline.json:
   • 0.startDate: must be in "YYYY-MM" format, e.g. "2021-03"
```

The number (`0`) is the position in the list — `0` is the first item, `1` the
second, and so on.

## Files

| File | What it controls |
| --- | --- |
| `profile.json` | Your name, title, tagline, email, location, social links, nav menu |
| `timeline.json` | The career/education timeline (the "My journey" section) |
| `skills.json` | The skills section, grouped into categories |
| `projects.json` | The projects section |
| `achievements.json` | The achievements section |
| `certificates.json` | The `/certificates` page, grouped by topic |

## Rules that apply everywhere

- Files are **JSON**: keys and text go in `"double quotes"`, items are separated
  by commas, and there is **no trailing comma** after the last item.
- Dates are written as `"YYYY-MM"` (year-dash-month), e.g. `"2021-03"` for March 2021.
- URLs must be full links starting with `https://`.
- Fields marked _(optional)_ below can be left out entirely — just remove the line.

## Field reference

### `profile.json`
```jsonc
{
  "name": "Your Name",
  "title": "Your Role",
  "tagline": "One-line summary shown in the hero.",
  "siteUrl": "https://yourdomain.com",   // full URL, used for SEO
  "email": "you@example.com",
  "location": "City, Country",
  "resumeUrl": "/resume.pdf",            // put resume.pdf in the public/ folder
  "social": {
    "github": "https://github.com/you",
    "linkedin": "https://linkedin.com/in/you",
    "twitter": "https://x.com/you"       // optional
  },
  "nav": [                                // the top menu, in order
    { "label": "About", "href": "#about" },        // "#id" jumps to a section
    { "label": "Certificates", "href": "/certificates" }  // "/path" opens a page
  ]
}
```

### `timeline.json` — a list of events
```jsonc
{
  "id": "current-role",                   // unique, no spaces
  "type": "work",                         // work | education | certification | achievement | project
  "title": "Senior Software Developer",
  "organization": "Company Name",
  "organizationUrl": "https://...",       // optional
  "startDate": "2022-01",
  "endDate": "2024-06",                   // optional — omit if ongoing
  "isCurrent": true,                      // optional — shows a green "Current" dot
  "location": "Remote",                   // optional
  "description": "What you did.",
  "highlights": ["Bullet 1", "Bullet 2"], // optional
  "skills": ["TypeScript", "AWS"],         // optional
  "logoUrl": "/logos/company.svg"          // optional — put the file in public/logos/
}
```

### `skills.json` — a list of categories
```jsonc
{
  "id": "languages",
  "label": "Languages",
  "icon": "Code2",                         // a lucide-react icon name (see below)
  "skills": [
    { "name": "TypeScript", "level": 5, "yearsOfExperience": 5 }  // level is 1–5
  ]
}
```

### `projects.json` — a list of projects
```jsonc
{
  "id": "project-1",
  "title": "Project Name",
  "type": "open-source",                   // work | open-source | side-project
  "description": "Short description.",
  "longDescription": "Longer text.",       // optional
  "imageUrl": "/projects/thumb.png",       // optional — put file in public/
  "techStack": ["Go", "Redis"],
  "githubUrl": "https://github.com/...",   // optional
  "liveUrl": "https://...",                // optional
  "featured": true,
  "year": 2023,
  "status": "active"                       // active | archived | in-progress
}
```

### `achievements.json` — a list of achievements
```jsonc
{
  "id": "award-1",
  "category": "award",                     // certification | award | publication | speaking | milestone
  "title": "Engineer of the Year",
  "issuer": "Company",
  "year": 2021,
  "month": 3,                              // optional (1–12)
  "url": "https://...",                    // optional
  "description": "What it was for.",       // optional
  "iconName": "Trophy"                     // optional — a lucide-react icon name
}
```

### `certificates.json` — topics, each with a list of certificates
```jsonc
{
  "topic": "Cloud & Infrastructure",       // section sub-heading
  "certificates": [
    {
      "id": "aws-saa",
      "title": "AWS Certified Solutions Architect — Associate",
      "issuer": "Amazon Web Services",
      "date": "2021-03",
      "description": "What it covers.",
      "skills": ["AWS", "IAM"],            // optional
      "credentialUrl": "https://...",      // optional
      "credentialId": "ABC-123"            // optional
    }
  ]
}
```

## Icon names

`icon` (skills) and `iconName` (achievements) use **lucide-react** icon names.
Browse them at <https://lucide.dev/icons> and use the name in PascalCase,
e.g. `Code2`, `Cloud`, `Trophy`, `Star`, `Mic`, `FileText`.

## Images & logos

Put image files in the `public/` folder and reference them with a path that
starts with `/`. For example, a file at `public/logos/aws.svg` is referenced as
`"/logos/aws.svg"`.
