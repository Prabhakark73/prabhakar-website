# Personal website of Prabhakar Kumar

Plain HTML, CSS and JavaScript. No build step, no server, no database.

## Preview on your computer
Double-click `index.html`. (The resume button only appears once the site is online.)

## Put it online (free, Vercel Hobby plan)

Option A, with GitHub (best, because every later edit goes live by itself):
1. Create a GitHub account with your PERSONAL email, not the IIT Delhi one.
2. New repository, then "uploading an existing file". Drag in everything INSIDE this folder (index.html must be at the top level). Commit.
3. Sign in at vercel.com with that GitHub account. Add New, then Project, then import the repository.
4. Project name: `prabhakar-kr`. Framework preset: Other. Leave build settings empty. Deploy.
5. Check the address under Settings, Domains. If the name was taken, Vercel gives a different one.

Option B, from the terminal (needs Node.js):
    cd prabhakar-kr-site
    npx vercel        (answer the prompts; project name: prabhakar-kr)
    npx vercel --prod

## If your address is not prabhakar-kr.vercel.app
The address is written into the page headers, sitemap.xml and robots.txt (link previews depend on it).
Replace it everywhere. On a Mac, inside this folder:

    grep -rl 'prabhakar-kr.vercel.app' . | xargs sed -i '' 's/prabhakar-kr\.vercel\.app/NEW-NAME.vercel.app/g'

## Common edits
| Change | Where |
|---|---|
| Add your resume | save it as files/Prabhakar-Kumar-Resume.pdf |
| New publication | publications.html: copy one <li data-kind="..."> block |
| New award | awards.html: copy one tile |
| Add a micrograph | put the image in assets/img/micrographs/ and add one entry to assets/js/micrographs.js |
| New instrument | characterisation.html: copy one table row |
| New job or role | experience.html: copy one <li> block |
| TU/e stay ends | index.html, about.html, experience.html, research.html, research/tue.html, contact.html ("Currently") |
| New photo | put it in assets/img/ (keep it under 300 KB) |
| Colours | the variables at the top of assets/css/style.css |

The header menu and footer are repeated in every page, so change them in all pages with find-and-replace.
