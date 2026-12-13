import { Link } from "react-router-dom";

function AboutPage() {
  return (
    <div>
      <header>
        <div className="center">
          <div className="horizontalNavButtonGroup">
            <Link className="navButton" to="/">Back</Link>
            <Link className="navButton" to="/bal">Play</Link>
          </div>
        </div>
      </header>
      <main>
        <div className="center">
          <div className="pageTitle">
            <h1>Bal - About</h1>
          </div>
          <div className="textBox">
            The name of the game, Bal, is the Dutch word for “ball”, and as you might expect, the game contains many different 
            kinds of balls.<br />
            Bal has been programmed by Fred Bolder throughout its development, first in Turbo Pascal, then in C#, and now in JavaScript. 
            Over the years, many new features and levels have been added.<br />
            This game is best played on a PC, but it also includes many smaller levels designed specifically for playing on a phone. 
            Google Chrome is the recommended browser for playing the game, although many other browsers are also supported.
          </div>
        </div>
      </main>
    </div>
  );
}

export default AboutPage;

