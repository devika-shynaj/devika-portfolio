# Devika Portfolio

## Run the website
1. Open this folder in VS Code.
2. Open Terminal → New Terminal.
3. Run `npm.cmd install`
4. Run `npm.cmd run dev`
5. Open the local URL shown in the terminal.

## Personal photo
Place your image in the `public` folder and name it `profile.jpg`. The hero currently uses a designed placeholder. To show your photo, edit `src/App.jsx` and replace the `portrait-placeholder` div inside `.portrait-card` with:
`<img className="profile-image" src="/profile.jpg" alt="Devika PS" />`
Then add `.profile-image{width:100%;height:100%;object-fit:cover;border-radius:140px 140px 15px 15px}` to `src/styles.css`.

## Resume
Your resume PDF is included as `public/resume.pdf`. To add a Download Resume button, add a link with `href="/resume.pdf"` and `download` where you want it.

## Audio
The site uses the browser's built-in text-to-speech. It attempts to play the Professional Summary when the page opens, but browsers often block autoplay until the visitor interacts with the page. The Listen buttons work as the reliable fallback. The selected voice depends on voices installed on the visitor's device/browser; a female-sounding English voice is selected when available.
