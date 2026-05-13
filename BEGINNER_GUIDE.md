# Beginner Guide: Make Your Own Visual Resume Repository

This guide explains how to use this project even if you are new to HTML, Git, GitHub, or command-line tools.

## What This Project Is

This project is a resume template built with:

- `resume.html`: the editable resume file. This contains the resume content, layout, and styling.
- `generate-pdf.js`: a script that turns `resume.html` into a PDF.
- `package.json`: tells Node.js which command to run and which dependency is needed.
- `README.md`: a short project overview.

The main file you will edit most often is `resume.html`.

## What You Need Installed

Before using this project, install:

- Git: used to save versions of your work and push to GitHub.
- Node.js: used to run the PDF generator.
- A browser such as Chrome: useful for previewing and printing the resume.
- A GitHub account: used to publish your repository online.

To check whether Git and Node.js are installed, open Terminal and run:

```bash
git --version
node --version
npm --version
```

If any command says it was not found, install that tool first.

## Step 1: Copy This Project

If you already have this folder on your computer, go to it:

```bash
cd /Users/ldmello/visual-resume-template
```

If someone else wants to use the project, they can copy the whole folder and rename it, for example:

```bash
cp -R /Users/ldmello/visual-resume-template ~/my-visual-resume
cd ~/my-visual-resume
```

## Step 2: Edit the Resume

Open `resume.html` in a code editor.

Good editor options:

- Cursor: beginner-friendly if you want AI help while editing.
- Visual Studio Code: a popular free code editor.
- Sublime Text: lightweight text editor.
- TextEdit on Mac: works for simple edits, but use plain-text mode.

If you have Cursor installed, open the whole project folder with:

```bash
cursor /Users/ldmello/visual-resume-template
```

If you have Visual Studio Code installed, open the folder with:

```bash
code /Users/ldmello/visual-resume-template
```

If those commands do not work, open the editor manually, choose `File > Open Folder`, and select:

```text
/Users/ldmello/visual-resume-template
```

Look for the visible text inside the HTML, such as:

- Name
- Email
- Phone
- Summary
- Skills
- Work Experience
- Education
- Awards and Accomplishments

Change the text to your own information.

Be careful not to delete HTML tags such as:

```html
<section>
<ul>
<li>
<p>
```

The words between the tags are usually what you should edit.

Example:

```html
<h1 class="name">Your Name</h1>
```

You can change `Your Name` to your real name, but keep the `<h1>` tags.

After editing, save the file:

- On Mac: press `Command + S`
- On Windows/Linux: press `Ctrl + S`

Saving is important. The browser and PDF generator will only show the latest changes after the file is saved.

## Step 3: Preview the Resume in a Browser

From Terminal, run:

```bash
open resume.html
```

This opens the resume in your browser.

You can also open it with the full path:

```bash
open /Users/ldmello/visual-resume-template/resume.html
```

If you specifically want to open it in Google Chrome on Mac:

```bash
open -a "Google Chrome" /Users/ldmello/visual-resume-template/resume.html
```

To view new changes:

1. Edit `resume.html`.
2. Save the file with `Command + S`.
3. Go back to the browser.
4. Refresh the page with `Command + R`.

If the browser does not update, make sure you saved the file in the editor first.

## Step 4: Generate a PDF

Install the project dependencies:

```bash
npm install
```

Generate the PDF:

```bash
npm run pdf
```

This creates:

```text
resume.pdf
```

You can open it with:

```bash
open resume.pdf
```

If you edit the resume again, repeat:

```bash
npm run pdf
open resume.pdf
```

This regenerates the PDF and opens the newest version.

## Step 5: Check That the PDF Is One Page

Open the generated PDF and check whether it is one page.

If it becomes two pages, reduce content in one of these places:

- Long work experience bullets
- Summary paragraph
- Skills list
- Education thesis details
- Awards and accomplishments

The easiest place to shorten content is usually older work experience.

## Step 6: Create a New GitHub Repository

Go to GitHub and create a new repository.

Recommended settings:

- Repository name: something like `visual-resume` or `my-resume`
- Visibility: public if you want to share it, private if you do not
- Do not add a README from GitHub if your local folder already has one

After creating the repository, GitHub will show you a repository URL like:

```text
https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
```

Copy that URL.

## Step 7: Initialize Git Locally

Inside your resume folder, run:

```bash
git init
git branch -M main
```

Check the current status:

```bash
git status
```

You should see your project files listed as untracked.

## Step 8: Connect the Local Folder to GitHub

Replace the URL below with your own GitHub repository URL:

```bash
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
```

Check that it worked:

```bash
git remote -v
```

You should see your GitHub URL listed for `fetch` and `push`.

## Step 9: Commit the Files

Add the files:

```bash
git add README.md BEGINNER_GUIDE.md package.json generate-pdf.js resume.html
```

If you also want to include the generated PDF, add it too:

```bash
git add resume.pdf
```

Create your first commit:

```bash
git commit -m "Add visual resume"
```

## Step 10: Push to GitHub

Push your code:

```bash
git push -u origin main
```

After this, refresh your GitHub repository page. Your files should appear there.

## Step 11: Update the Resume Later

Whenever you edit `resume.html`, save the file and preview it again:

```bash
open resume.html
```

Generate a fresh PDF:

```bash
npm run pdf
```

Then commit and push the update:

```bash
git add resume.html resume.pdf
git commit -m "Update resume"
git push
```

## Optional: Publish With GitHub Pages

If the repository is public, you can publish the HTML resume as a website.

On GitHub:

1. Open your repository.
2. Go to `Settings`.
3. Go to `Pages`.
4. Under `Build and deployment`, choose `Deploy from a branch`.
5. Select branch `main`.
6. Select folder `/root`.
7. Save.

GitHub will give you a website URL after a few minutes.

## Common Problems

### "fatal: not a git repository"

You are either in the wrong folder or you have not run:

```bash
git init
```

Run:

```bash
pwd
ls
```

Make sure you are inside the folder that contains `resume.html`.

### "remote origin already exists"

This means a GitHub remote is already connected.

Check it:

```bash
git remote -v
```

If it points to the wrong repository, replace it:

```bash
git remote set-url origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
```

### "Permission denied" or login errors when pushing

You may need to log in to GitHub.

If you use GitHub CLI:

```bash
gh auth login
```

Then try:

```bash
git push
```

## What Not to Commit

Do not commit private files such as:

- Passwords
- API keys
- `.env` files
- Private company documents
- Confidential internal code

This resume project should only contain files you are comfortable sharing.

## Quick Command Summary

For a brand-new repository:

```bash
cd /path/to/your/resume-folder
npm install
npm run pdf
git init
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git add README.md BEGINNER_GUIDE.md package.json generate-pdf.js resume.html resume.pdf
git commit -m "Add visual resume"
git push -u origin main
```

