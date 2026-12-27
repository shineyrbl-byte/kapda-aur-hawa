# Kapda aur Hawa

The washing is wet, the wind is bored, and Papa’s vest wants to see the world.

**Play it: https://shineyrbl-byte.github.io/kapda-aur-hawa/**

![Kapda aur Hawa](screenshot.png)

## How to play

Pull, cut and peg a saree, a towel or a vest, and turn the wind up. In the storm, the pegs jump off for 25 seconds, and you put them back.

## How it works

The cloth is a net of points, and every thread pulls back to its own length many times in each step (Verlet integration). Pull a thread too far, and it tears.

Plain HTML, CSS and JavaScript. No build step and no accounts. The rules are in `logic.js` and the screen is in `app.js`.

## Run it

```
npm run dev
npm test
```

Then open http://localhost:4190.
