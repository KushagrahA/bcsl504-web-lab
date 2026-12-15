# BCSL504 Web Technology Laboratory

Ten Web Technology Laboratory exercises and two programming assignments for Bangalore Institute of Technology.

| Program | Source | Browser output |
| --- | --- | --- |
| 01 · HTML and résumé | [Program 01](public/01) | [Screenshot](output/01.png) |
| 02 · Class timetable | [Program 02](public/02) | [Screenshot](output/02.png) |
| 03 · External stylesheet | [Program 03](public/03) | [Screenshot](output/03.png) |
| 04 · Registration form | [Program 04](public/04) | [Screenshot](output/04.png) |
| 05 · Semantic newspaper | [Program 05](public/05) | [Screenshot](output/05.png) |
| 06 · Calculator | [Program 06](public/06) | [Screenshot](output/06.png) |
| 07 · JSON, dates, CSV and SHA-256 | [Program 07](public/07) | [Screenshot](output/07.png) |
| 08 · React issue tracker | [Program 08](public/08) | [Screenshot](output/08.png) |
| 09 · jQuery content and animation | [Program 09](public/09) | [Screenshot](output/09.png) |
| 10 · Ajax | [Program 10](public/10) | [Screenshot](output/10.png) |

The PNGs are direct browser captures of these programs. Programs 01–06 follow the supplied lab record examples, including the photographed CSE-B timetable for Program 02. The registration capture uses sample data. Program 07 uses Papa Parse for CSV and includes a Node.js version of the SHA-256 program.

## Run locally

Run `python3 -m http.server 8765 --bind 127.0.0.1 --directory public` from the repository root and open `http://127.0.0.1:8765/`. The server supports the file requests in Programs 08 and 10.

Run `node public/07/hash.cjs hello` to exercise Node’s `crypto.createHash()`. The output is in [07-node.txt](output/07-node.txt).

## Programming assignments

1. [Résumé and bio-data](public/resume) is a two-page HTML and CSS website.
2. [Workshop application](public/application) uses HTML, CSS, JavaScript, jQuery and a [PHP handler](api/apply.php). The handler validates inputs and displays the submitted details on the response page. It uses no database.

For local PHP testing, use a temporary copy of `public/` with `api/` copied into it. Run `php -S 127.0.0.1:8765 -t /path/to/temporary-copy`. The production routing is defined in [vercel.json](vercel.json).

## Live links

- [Programs 1–10](https://kushagraha.github.io/bcsl504-web-lab/public/)
- [Assignment 1 · Résumé and bio-data](https://bcsl504-web-lab.vercel.app/resume/)
- [Assignment 2 · Workshop application](https://bcsl504-web-lab.vercel.app/application/)

The Vercel application posts to a server-side PHP endpoint. The GitHub Pages mirror runs the same PHP handler in the browser through WebAssembly.
