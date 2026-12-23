import { ObjectView } from '@/components/ObjectView';
import { Work } from '@/components/Work';
import { LocalTime } from '@/components/LocalTime';
import { KeyText } from '@/components/KeyText';
import { Arrow, Github } from '@/components/Icons';
import { experience, projects, site } from '@/data/site';

export default function Home() {
  return (
    <>
      <section className="hero shell">
        <div className="introduction">
          <p className="role">
            <i aria-hidden="true" />
            {site.role}
          </p>
          <h1>
            Ridha Fahmi
            <br />
            Junaidi<span>.</span>
          </h1>
          <p className="intro">
            I build <mark>software</mark>, <mark>AI tools</mark> and <mark>automation</mark> from
            Banjarmasin, Indonesia.
          </p>
          <div className="actions">
            <a className="button" href="#work">
              View my work <Arrow direction="down" />
            </a>
            <a className="github" href={site.github}>
              <Github />
              GitHub
              <Arrow />
            </a>
          </div>
        </div>
        <ObjectView
          model="computer"
          description="A vintage desktop computer with an orange pixel smile, keyboard and mouse"
        />
      </section>
      <Work
        items={projects.map(({ title, category, highlight, slug, model, tint, chapters }) => ({
          title,
          category,
          highlight,
          cover: '/work/' + slug + '/' + chapters[0][2] + '.webp',
          slug,
          model,
          tint,
        }))}
      />
      <section className="career shell split" id="experience">
        <h2>Experience</h2>
        <div>
          {experience.map((job) => (
            <details key={job.title}>
              <summary>
                <span>
                  <strong>
                    <KeyText>{job.title}</KeyText>
                  </strong>
                  {job.company}
                </span>
                <span className="date">{job.date}</span>
                <span className="expand" aria-hidden="true" />
              </summary>
              <p>
                <KeyText>{job.detail}</KeyText>
              </p>
            </details>
          ))}
        </div>
      </section>
      <section className="about shell split" id="about">
        <div>
          <h2>About me</h2>
          <p className="location">
            <svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              aria-hidden="true"
            >
              <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>{' '}
            Banjarmasin, Indonesia
          </p>
          <LocalTime />
        </div>
        <div className="bio">
          <p>
            I’m Ridha, a software engineer from <mark>South Kalimantan</mark>. I started in web
            development, worked on AI tools for retail teams and now build <mark>SAP applications</mark>{' '}
            at Jhonlin Group.
          </p>
          <p>
            I like to start with a question someone in the room can answer. Can a cashier finish an order
            when the <mark>network drops</mark>? Can a manager trace a number on a dashboard back to the
            transaction behind it?
          </p>
          <p>
            Those questions shape how I design the interface, write the backend and test what happens
            when <mark>something goes wrong</mark>.
          </p>
        </div>
      </section>
    </>
  );
}
