import styles from "@/app/page.module.css";
import Image from "next/image";
import MarchBoard2025 from "@/public/2025-03-01_Work-Board@0.25x.png";
import DecemberBoard2024 from "@/public/2024-12-01_Work-Board@0.25x.png";
import JanuaryBoard2025 from "@/public/2025-01-01_Work-Board@0.25x.png";
import FebruaryBoard2025 from "@/public/2025-02-01_Work-Board@0.25x.png";
import AprilBoard2025 from "@/public/2025-04-01_Work-Board@0.25x.png";
import MayBoard2025 from "@/public/2025-05-01_Work-Board@0.25x.png";
import JuneBoard2025 from "@/public/2025-06-01_Work-Board@0.25x.png";
import JulyBoard2025 from "@/public/2025-07-01_Work-Board@0.25x.png";
import AugustBoard2025 from "@/public/2025-08-01_Work-Board@0.25x.png";
import SeptemberBoard2025 from "@/public/2025-09-01_Work-Board@0.25x.png";
import OctoberBoard2025 from "@/public/2025-10-01_Work-Board@0.25x.png";
import NovemberBoard2025 from "@/public/2025-11-01_Work-Board@0.25x.png";
import DecemberBoard2025 from "@/public/2025-12-01_Work-Board@0.25x.png";
import JanuaryBoard2026 from "@/public/2026-01-01_Work-Board@0.25x.png";
import FebruaryBoard2026 from "@/public/2026-02-01_Work-Board@0.25x.png";
import MarchBoard2026 from "@/public/2026-03-01_Work-Board@0.25x.png";
import AprilBoard2026 from "@/public/2026-04-01_Work-Board@0.25x.png";
import MayBoard2026 from "@/public/2026-05-01_Work-Board@0.25x.png";
import JuneBoard2026 from "@/public/2026-06-01_Work-Board@0.25x.png";
import JulyBoard2026 from "@/public/2026-07-01_Work-Board@0.25x.png";
import AugustBoard2026 from "@/public/2026-08-01_Work-Board@0.25x.png";
import SeptemberBoard2026 from "@/public/2026-09-01_Work-Board@0.25x.png";
import OctoberBoard2026 from "@/public/2026-10-01_Work-Board@0.25x.png";
import NovemberBoard2026 from "@/public/2026-11-01_Work-Board@0.25x.png";
import MainLogo from "@/public/snap-and-code_main-logo.svg";
import { Video } from "../components/Video";

export default function Projects() {
  return (
    <>
      <main className={styles.main}>
        <h1>Projects</h1>
        <article className="container">
          <h2>November 2026</h2>
          <div className="row">
            <div className="col-md-2 mt-2 order-md-last">
              <h3>Programs Used</h3>
              <ul>
                <li>Adobe Premiere Pro</li>
                <li>Adobe Lightroom</li>
                <li>Adobe Illustrator</li>
                <li>Adobe Photoshop</li>
                <li>Adobe InDesign</li>
              </ul>
            </div>
            <div className="col-md-8 mt-2 order-md-first">
              <Image
                src={NovemberBoard2026}
                alt="Projects completed in November 2026"
                className="img-fluid"
              />
            </div>
          </div>
        </article>
        <article className="container">
          <h2>October 2026</h2>
          <div className="row">
            <div className="col-md-2 mt-2 order-md-last">
              <h3>Programs Used</h3>
              <ul>
                <li>Adobe Illustrator</li>
                <li>Adobe Photoshop</li>
                <li>Adobe InDesign</li>
              </ul>
            </div>
            <div className="col-md-8 mt-2 order-md-first">
              <Image
                src={OctoberBoard2026}
                alt="Projects completed in October 2026"
                className="img-fluid"
              />
            </div>
          </div>
        </article>
        <article className="container">
          <h2>September 2026</h2>
          <div className="row">
            <div className="col-md-2 mt-2 order-md-last">
              <h3>Programs Used</h3>
              <ul>
                <li>Adobe After Effects</li>
                <li>Adobe Illustrator</li>
                <li>Adobe Premiere Pro</li>
                <li>Adobe Photoshop</li>
                <li>Adobe InDesign</li>
              </ul>
            </div>
            <div className="col-md-8 mt-2 order-md-first">
              <Image
                src={SeptemberBoard2026}
                alt="Projects completed in September 2026"
                className="img-fluid"
              />
            </div>
          </div>
        </article>
        <article className="container">
          <h2>August 2026</h2>
          <div className="row">
            <div className="col-md-2 mt-2 order-md-last">
              <h3>Programs Used</h3>
              <ul>
                <li>Adobe After Effects</li>
                <li>Adobe Illustrator</li>
                <li>Adobe Premiere Pro</li>
                <li>Adobe Photoshop</li>
                <li>Adobe InDesign</li>
              </ul>
            </div>
            <div className="col-md-8 mt-2 order-md-first">
              <Image
                src={AugustBoard2026}
                alt="Projects completed in August 2026"
                className="img-fluid"
              />
            </div>
          </div>
        </article>
        <article className="container">
          <h2>July 2026</h2>
          <div className="row">
            <div className="col-md-2 mt-2 order-md-last">
              <h3>Programs Used</h3>
              <ul>
                <li>Adobe Illustrator</li>
                <li>Adobe Photoshop</li>
                <li>Adobe InDesign</li>
              </ul>
            </div>
            <div className="col-md-8 mt-2 order-md-first">
              <Image
                src={JulyBoard2026}
                alt="Projects completed in July 2026"
                className="img-fluid"
              />
            </div>
          </div>
        </article>
        <article className="container">
          <h2>June 2026</h2>
          <div className="row">
            <div className="col-md-2 mt-2 order-md-last">
              <h3>Programs Used</h3>
              <ul>
                <li>Adobe Illustrator</li>
                <li>Adobe Photoshop</li>
                <li>Adobe InDesign</li>
              </ul>
            </div>
            <div className="col-md-8 mt-2 order-md-first">
              <Image
                src={JuneBoard2026}
                alt="Projects completed in June 2026"
                className="img-fluid"
              />
            </div>
          </div>
        </article>
        <article className="container">
          <h2>May 2026</h2>
          <div className="row">
            <div className="col-md-2 mt-2 order-md-last">
              <h3>Programs Used</h3>
              <ul>
                <li>Adobe Illustrator</li>
                <li>Adobe Photoshop</li>
                <li>Adobe InDesign</li>
                <li>Canva</li>
              </ul>
            </div>
            <div className="col-md-8 mt-2 order-md-first">
              <Image
                src={MayBoard2026}
                alt="Projects completed in May 2026"
                className="img-fluid"
              />
            </div>
          </div>
        </article>

        <article className="container">
          <h2>April 2026</h2>
          <div className="row">
            <div className="col-md-2 mt-2 order-md-last">
              <h3>Programs Used</h3>
              <ul>
                <li>Adobe Illustrator</li>
                <li>Adobe Photoshop</li>
                <li>Adobe InDesign</li>
              </ul>
            </div>
            <div className="col-md-8 mt-2 order-md-first">
              <Image
                src={AprilBoard2026}
                alt="Projects completed in April 2026"
                className="img-fluid"
              />
            </div>
          </div>
        </article>
        <article className="container">
          <h2>March 2026</h2>
          <div className="row">
            <div className="col-md-2 mt-2 order-md-last">
              <h3>Programs Used</h3>
              <ul>
                <li>Adobe Illustrator</li>
                <li>Adobe Photoshop</li>
                <li>Adobe InDesign</li>
              </ul>
            </div>
            <div className="col-md-8 mt-2 order-md-first">
              <Image
                src={MarchBoard2026}
                alt="Projects completed in March 2026"
                className="img-fluid"
              />
            </div>
          </div>
        </article>
        <article className="container">
          <h2>February 2026</h2>
          <div className="row">
            <div className="col-md-2 mt-2 order-md-last">
              <h3>Programs Used</h3>
              <ul>
                <li>Adobe Illustrator</li>
                <li>Adobe Photoshop</li>
                <li>Adobe InDesign</li>
              </ul>
            </div>
            <div className="col-md-8 mt-2 order-md-first">
              <Image
                src={FebruaryBoard2026}
                alt="Projects completed in February 2026"
                className="img-fluid"
              />
            </div>
          </div>
        </article>
        <article className="container">
          <h2>January 2026</h2>
          <div className="row">
            <div className="col-md-2 mt-2 order-md-last">
              <h3>Programs Used</h3>
              <ul>
                <li>Adobe Illustrator</li>
                <li>Adobe Photoshop</li>
                <li>Adobe InDesign</li>
              </ul>
            </div>
            <div className="col-md-8 mt-2 order-md-first">
              <Image
                src={JanuaryBoard2026}
                alt="Projects completed in January 2026"
                className="img-fluid"
              />
            </div>
          </div>
        </article>
        <article className="container">
          <h2>December 2025</h2>
          <div className="row">
            <div className="col-md-2 mt-2 order-md-last">
              <h3>Programs Used</h3>
              <ul>
                <li>Adobe Illustrator</li>
                <li>Canva</li>
                <li>Adobe Photoshop</li>
              </ul>
            </div>
            <div className="col-md-8 mt-2 order-md-first">
              <Image
                src={DecemberBoard2025}
                alt="Projects completed in December 2025"
                className="img-fluid"
              />
            </div>
          </div>
        </article>
        <article className="container">
          <h2>November 2025</h2>
          <div className="row">
            <div className="col-md-2 mt-2 order-md-last">
              <h3>Programs Used</h3>
              <ul>
                <li>Adobe Illustrator</li>
                <li>Canva</li>
                <li>Adobe Photoshop</li>
              </ul>
            </div>
            <div className="col-md-8 mt-2 order-md-first">
              <Image
                src={NovemberBoard2025}
                alt="Projects completed in November 2025"
                className="img-fluid"
              />
            </div>
          </div>
        </article>
        <article className="container">
          <h2>October 2025</h2>
          <div className="row">
            <div className="col-md-2 mt-2 order-md-last">
              <h3>Programs Used</h3>
              <ul>
                <li>Adobe Illustrator</li>
                <li>Canva</li>
                <li>Adobe Premiere Pro</li>
                <li>Adobe Lightroom</li>
                <li>Adobe InDesign</li>
              </ul>
            </div>
            <div className="col-md-8 mt-2 order-md-first">
              <Image
                src={OctoberBoard2025}
                alt="Projects completed in October 2025"
                className="img-fluid"
              />
            </div>
          </div>
        </article>
        <article className="container">
          <h2>September 2025</h2>
          <div className="row">
            <div className="col-md-2 mt-2 order-md-last">
              <h3>Programs Used</h3>
              <ul>
                <li>Adobe Illustrator</li>
                <li>Canva</li>
                <li>Adobe Premiere Pro</li>
                <li>Adobe Lightroom</li>
                <li>Adobe Photoshop</li>
              </ul>
            </div>
            <div className="col-md-8 mt-2 order-md-first">
              <Image
                src={SeptemberBoard2025}
                alt="Projects completed in September 2025"
                className="img-fluid"
              />
            </div>
          </div>
        </article>
        <article className="container">
          <h2>August 2025</h2>
          <div className="row">
            <div className="col-md-2 mt-2 order-md-last">
              <h3>Programs Used</h3>
              <ul>
                <li>Adobe Illustrator</li>
                <li>Canva</li>
                <li>Adobe Premiere Pro</li>
                <li>Adobe Lightroom</li>
                <li>Adobe Photoshop</li>
              </ul>
            </div>
            <div className="col-md-8 mt-2 order-md-first">
              <Image
                src={AugustBoard2025}
                alt="Projects completed in August 2025"
                className="img-fluid"
              />
            </div>
          </div>
        </article>
        <article className="container">
          <h2>July 2025</h2>
          <div className="row">
            <div className="col-md-2 mt-2 order-md-last">
              <h3>Programs Used</h3>
              <ul>
                <li>Adobe Illustrator</li>
                <li>Canva</li>
                <li>Wordpress</li>
              </ul>
            </div>
            <div className="col-md-8 mt-2 order-md-first">
              <Image
                src={JulyBoard2025}
                alt="Projects completed in July 2025"
                className="img-fluid"
              />
            </div>
          </div>
        </article>
        <article className="container">
          <h2>June 2025</h2>
          <div className="row">
            <div className="col-md-2 mt-2 order-md-last">
              <h3>Programs Used</h3>
              <ul>
                <li>Adobe Illustrator</li>
                <li>Canva</li>
                <li>Adobe Rush</li>
              </ul>
            </div>
            <div className="col-md-8 mt-2 order-md-first">
              <Image
                src={JuneBoard2025}
                alt="Projects completed in June 2025"
                className="img-fluid"
              />
            </div>
          </div>
        </article>
        <article className="container">
          <h2>May 2025</h2>
          <div className="row">
            <div className="col-md-2 mt-2 order-md-last">
              <h3>Programs Used</h3>
              <ul>
                <li>Adobe Illustrator</li>
                <li>Canva</li>
                <li>Adobe Premiere Pro</li>
              </ul>
            </div>
            <div className="col-md-8 mt-2 order-md-first">
              <Image
                src={MayBoard2025}
                alt="Projects completed in May 2025"
                className="img-fluid"
              />
            </div>
          </div>
        </article>
        <article className="container">
          <h2>April 2025</h2>
          <div className="row">
            <div className="col-md-2 mt-2  order-md-last">
              <h3>Programs Used</h3>
              <ul>
                <li>Adobe Illustrator</li>
                <li>Canva</li>
                <li>Adobe Premiere Pro</li>
              </ul>
            </div>
            <div className="col-md-8 mt-2 order-md-first">
              <Image
                src={AprilBoard2025}
                alt="Projects completed in April 2025"
                className="img-fluid"
              />
            </div>
          </div>
        </article>
        <article className="container">
          <h2>March 2025</h2>
          <div className="row">
            <div className="col-md-2 mt-2  order-md-last">
              <h3>Programs Used</h3>
              <ul>
                <li>Adobe Illustrator</li>
                <li>Canva</li>
              </ul>
            </div>
            <div className="col-md-8 mt-2 order-md-first">
              <Image
                src={MarchBoard2025}
                alt="Projects completed in March 2025"
                className="img-fluid"
              />
            </div>
          </div>
        </article>
        <article className="container">
          <h2>February 2025</h2>
          <div className="row">
            <div className="col-md-2 mt-2  order-md-last">
              <h3>Programs Used</h3>
              <ul>
                <li>Adobe Illustrator</li>
                <li>Canva</li>
                <li>Adobe Premiere Pro</li>
              </ul>
            </div>
            <div className="col-md-8 mt-2 order-md-first">
              <Image
                src={FebruaryBoard2025}
                alt="Projects completed in February 2025"
                className="img-fluid"
              />
            </div>
          </div>
        </article>
        <article className="container">
          <h2>January 2025</h2>
          <div className="row">
            <div className="col-md-4 mt-2 order-md-last">
              <h3>Programs Used</h3>
              <ul>
                <li>Adobe Illustrator</li>
                <li>Canva</li>
              </ul>
            </div>
            <div className="col-md-8 order-md-first">
              <Image
                src={JanuaryBoard2025}
                alt="Projects completed in January 2025"
                className="img-fluid"
              />
            </div>
          </div>
        </article>
        <article className="container">
          <h2>December 2024</h2>
          <div className="row">
            <div className="col-md-4 mt-2 order-md-last">
              <h3>Programs Used</h3>
              <ul>
                <li>Adobe Premiere Pro</li>
                <li>Adobe After Effects</li>
              </ul>
            </div>
            <div className="col-md-8 order-md-first">
              <Video src="MI_LearningHub.mp4" />
            </div>
          </div>
          <div className="row">
            <div className="col-md-4 mt-2  order-md-last">
              <h3>Programs Used</h3>
              <ul>
                <li>Canva</li>
              </ul>
            </div>
            <div className="col-md-8 order-md-first">
              <Image
                src={DecemberBoard2024}
                alt="Projects completed in December 2024"
                className="img-fluid"
              />
            </div>
          </div>
        </article>
      </main>
    </>
  );
}
