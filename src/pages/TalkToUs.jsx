import { useEffect } from "react";
import "./TalkToUs.css";
import { recordTalkToUsPage } from "../websiteAnalytics";

const email = "sales@ireps.co.za";

export default function TalkToUs() {
  useEffect(recordTalkToUsPage, []);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Talk to Us | iREPS";
    return () => { document.title = previousTitle; };
  }, []);

  return (
    <main className="talk-contact" aria-labelledby="talk-contact-title">
      <div className="talk-contact__layout">
        <div className="talk-contact__details">
          <img className="talk-contact__brand" src="/images/04_triangle_with_ireps.png" alt="iREPS" />
          <div className="talk-contact__heading">
            <h1 id="talk-contact-title">Talk to <em>Us</em></h1>
            <a className="talk-contact__email" href={`mailto:${email}`}>
              <span>{email}</span><span className="talk-contact__arrow" aria-hidden="true">↗</span>
            </a>
          </div>
          <section className="talk-contact__office" aria-labelledby="talk-contact-office">
            <h2 id="talk-contact-office">iREPS Office</h2>
            <address>
              7 Gold Reef Rd<br />
              Reef Business Park, Suite 6C<br />
              Ormonde, Johannesburg, 2091
            </address>
          </section>
        </div>
        <div className="talk-contact__reception">
          <img src="/images/talk-to-us-lounge-host.jpg" width="375" height="550"
            alt="An iREPS host welcomes a visitor in the virtual lounge." />
        </div>
      </div>
    </main>
  );
}
