# hi — animations & stuff

A static website (plain HTML, CSS and JavaScript) for my animations.

- `index.html`: the page
- `style.css`: the Frutiger Aero look
- `script.js`: the player, Library, search and title screen
- `assets/`: background, clouds, videos and covers

## Put it online with GitHub Pages

1. Make a new public repository on GitHub, for example `hi`.
2. Upload everything in this folder, keeping the `assets` folder as it is: **Add file → Upload files**, drag the files in, then **Commit changes**.
3. Go to **Settings → Pages**. Under "Build and deployment", set Source to **Deploy from a branch**, Branch to **main** and the folder to **/ (root)**, then click **Save**.
4. After a minute or two, the site is live at `https://YOUR-USERNAME.github.io/hi/`.

## Add a new animation

1. Put the video (`.mp4`, under 100 MB) and its cover in `assets/`.
2. In `script.js`, add it to `ANIMS`, `SONGS` and `ITEMS` at the top, following the two that are there.

## Links

- `#stuff/rev` opens REVENGE
- `#stuff/rain` opens no more rainy days
- `#stuff/wii` opens Wii sports (rkky)
- `#stuff/aimh` opens All In My Hands (idkcap)
- `#library/rain` opens the song page
