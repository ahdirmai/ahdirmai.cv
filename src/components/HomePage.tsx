import { ObjectView } from '@/components/ObjectView';
import { Work } from '@/components/Work';
import { LocalTime } from '@/components/LocalTime';
import { KeyText } from '@/components/KeyText';
import { Arrow, Github } from '@/components/Icons';
import { experience, projects, site } from '@/data/site';
import { pengalaman, proyek } from '@/data/indonesian';
import type { Locale } from '@/data/locale';

export function HomePage({ locale }: { locale: Locale }) {
  const id = locale === 'id';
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
            {id ? <>Saya membuat <mark>perangkat lunak</mark>, <mark>alat AI</mark>, dan <mark>otomasi</mark> dari Banjarmasin, Indonesia.</>
              : <>I build <mark>software</mark>, <mark>AI tools</mark> and <mark>automation</mark> from Banjarmasin, Indonesia.</>}
          </p>
          <div className="actions">
            <a className="button" href="#work">
              {id ? 'Lihat proyek' : 'View my work'} <Arrow direction="down" />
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
          locale={locale}
          description={id ? 'Komputer desktop klasik dengan senyum piksel oranye, papan ketik, dan tetikus' : 'A vintage desktop computer with an orange pixel smile, keyboard and mouse'}
        />
      </section>
      <Work
        locale={locale}
        items={(id ? proyek : projects).map(({ title, category, highlight, slug, model, tint, chapters }) => ({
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
        <h2>{id ? 'Pengalaman' : 'Experience'}</h2>
        <div>
          {(id ? pengalaman : experience).map((job) => (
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
          <h2>{id ? 'Tentang saya' : 'About me'}</h2>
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
        <div className="bio">{id ? <>
          <p>Saya Ridha, seorang programmer dari <mark>Kalimantan Selatan</mark>. Saya memulai karier sebagai web developer, kemudian mengerjakan alat AI untuk tim ritel. Sekarang saya membuat <mark>aplikasi SAP</mark> di Jhonlin Group.</p>
          <p>Saya mulai dari pertanyaan yang bisa dijawab langsung oleh orang yang memakai produknya. Bisakah kasir menyelesaikan pesanan saat <mark>koneksi putus</mark>? Bisakah manajer menelusuri angka dasbor sampai ke transaksi asal?</p>
          <p>Pertanyaan itu membentuk cara saya merancang antarmuka, menulis backend, dan menguji apa yang terjadi saat <mark>ada masalah</mark>.</p>
        </> : <>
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
        </>}</div>
      </section>
      <section className="about shell split" id="services">
        <h2>{id ? 'Web Developer Banjarmasin' : 'Web development in Banjarmasin'}</h2>
        <div className="bio">
          <p>{id ? 'Mau bikin website untuk bisnis di Banjarmasin?' : 'Need a website for your business in Banjarmasin?'}</p>
          <p>{id
            ? 'Saya bisa membantu membuat website profil perusahaan, katalog produk, atau aplikasi web untuk operasional, seperti kasir dan dasbor. Kita bisa mulai dari proses yang paling banyak menyita waktu tim Anda.'
            : 'I build company websites, product catalogs, and web apps for day-to-day operations, such as checkout systems and dashboards. We can start with the workflow that takes your team the most time.'}</p>
          <a className="button" href="#contact">
            {id ? 'Diskusikan proyek' : 'Discuss a project'} <Arrow />
          </a>
        </div>
      </section>
    </>
  );
}
