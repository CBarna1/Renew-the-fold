import { FluentProvider, webLightTheme, Button } from '@fluentui/react-components'
import { campaign } from './content/campaign'
import { PlaceholderNotice } from './components/PlaceholderNotice'
import './App.css'

const Icon = ({ name }: { name: 'church' | 'facelift' | 'people' | 'globe' | 'clock' | 'question' }) => (
  <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
    {name === 'church' && <><path d="M3 10.5 12 3l9 7.5" /><path d="M5.5 9.5V21h13V9.5M9 21v-7h6v7" /></>}
    {name === 'facelift' && <><path d="M4 20V8l8-5 8 5v12" /><path d="M8 20v-6h8v6M9 9h.01M15 9h.01" /></>}
    {name === 'people' && <><circle cx="9" cy="8" r="3" /><path d="M3 20v-1a6 6 0 0 1 12 0v1M16 5a3 3 0 0 1 0 6M18 14a5 5 0 0 1 3 5v1" /></>}
    {name === 'globe' && <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></>}
    {name === 'clock' && <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>}
    {name === 'question' && <><circle cx="12" cy="12" r="9" /><path d="M9.6 9a2.5 2.5 0 1 1 4.5 1.5c-1.1 1-2.1 1.3-2.1 3M12 17h.01" /></>}
  </svg>
)

function InfoCard({
  icon,
  title,
  children,
}: {
  icon: Parameters<typeof Icon>[0]['name']
  title: string
  children: React.ReactNode
}) {
  return (
    <article className="info-card">
      <span className="info-card__icon"><Icon name={icon} /></span>
      <h3>{title}</h3>
      <div className="info-card__body">{children}</div>
    </article>
  )
}

function App() {
  return (
    <FluentProvider theme={webLightTheme}>
      <div className="site-shell">
        <header className="site-header">
          <a className="brand" href="#campaign" aria-label={`${campaign.parishName} campaign home`}>
            <span className="brand__mark" aria-hidden="true">GS</span>
            <span>{campaign.parishName}</span>
          </a>
          <nav className="nav" aria-label="Campaign navigation">
            <a className="nav__active" href="#story">Our story</a>
            <a href="#gallery">Gallery</a>
            <a href="#facelift">The facelift</a>
            <a href="#giving">Ways to give</a>
            <a href="#timeline">Timeline</a>
            <Button as="a" appearance="primary" shape="circular" href="#details">
              Campaign details
            </Button>
          </nav>
        </header>

        <main>
          <section className="hero" id="campaign" aria-labelledby="hero-title">
            <div className="hero__content">
              <p className="eyebrow">{campaign.parishName} · {campaign.location}</p>
              <h1 id="hero-title">{campaign.campaignName}</h1>
              <p className="hero__subtitle">{campaign.tagline}</p>
              <p className="hero__intro">
                A community campaign to care for the church, parish house, grounds and parish buildings.
              </p>
              <div className="hero__actions">
                <Button as="a" shape="circular" appearance="primary" href="#facelift">
                  Explore the facelift
                </Button>
                <Button as="a" shape="circular" appearance="secondary" href="#giving">
                  Giving information
                </Button>
              </div>
            </div>
          </section>

          <section className="section" id="story" aria-labelledby="story-title">
            <div className="section-heading">
              <span className="section-heading__mark" aria-hidden="true" />
              <div>
                <h2 id="story-title">A parish built by people who gave</h2>
                <p>{campaign.formerName} · {campaign.location}</p>
              </div>
            </div>
            <div className="story-panel">
              <p>{campaign.story}</p>
              <p>{campaign.storyContinuation}</p>
            </div>
            <h3 className="subheading">A parish that has always served</h3>
            <div className="card-grid card-grid--wide">
              {campaign.ministries.map((ministry) => (
                <InfoCard key={ministry} icon="people" title={ministry}>
                  Part of the parish story described in the campaign pack.
                </InfoCard>
              ))}
            </div>
            <p className="source-note">
              Historical details are drawn from the campaign pack and parish histories it references. Please confirm
              that details remain current before publication.
            </p>
          </section>

          <section className="section" id="gallery" aria-labelledby="gallery-title">
            <div className="section-heading">
              <span className="section-heading__mark" aria-hidden="true" />
              <div>
                <h2 id="gallery-title">Parish memories and community</h2>
                <p>Photographs from the parish archive and community gatherings.</p>
              </div>
            </div>
            <div className="gallery-grid">
              {campaign.galleryImages.map((image, index) => {
                const imageUrl = `/Images/${encodeURIComponent(image.file)}`
                return (
                  <a
                    className="gallery-card"
                    href={imageUrl}
                    key={image.file}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open full-size photo: ${image.alt}`}
                  >
                    <img
                      src={imageUrl}
                      alt={image.alt}
                      loading={index < 4 ? 'eager' : 'lazy'}
                      decoding="async"
                    />
                  </a>
                )
              })}
            </div>
            <PlaceholderNotice label="Photo permissions">
              Confirm permission to publicly share photographs of identifiable people before launch.
            </PlaceholderNotice>
          </section>

          <section className="section" id="facelift" aria-labelledby="facelift-title">
            <div className="section-heading">
              <span className="section-heading__mark" aria-hidden="true" />
              <div>
                <h2 id="facelift-title">A home worth renewing</h2>
                <p>The campaign pack outlines these proposed areas of work. The Parish Council must confirm final scope and budgets.</p>
              </div>
            </div>
            <div className="card-grid card-grid--wide">
              {campaign.renovationAreas.map((area) => (
                <InfoCard key={area.name} icon="facelift" title={area.name}>
                  {area.work}
                </InfoCard>
              ))}
            </div>
            <PlaceholderNotice label="Work scope and budget to confirm">
              Final building condition, work list, quotations, contingency and total budget must be approved before launch.
            </PlaceholderNotice>
          </section>

          <section className="section" id="giving" aria-labelledby="giving-title">
            <div className="section-heading">
              <span className="section-heading__mark" aria-hidden="true" />
              <div>
                <h2 id="giving-title">Every gift counts</h2>
                <p>The campaign pack proposes several ways to contribute. Confirm the active options and details with the Parish Council before giving.</p>
              </div>
            </div>
            <div className="giving-grid">
              {campaign.givingMethods.map((method) => (
                <InfoCard key={method.name} icon="globe" title={method.name}>
                  {method.detail}
                </InfoCard>
              ))}
            </div>
            <div className="giving-panel giving-panel--levels">
              <h3>Draft giving levels</h3>
              <p className="draft-note">Suggested levels from the campaign pack; amounts and impact examples require confirmation.</p>
              <ul className="level-list">
                {campaign.givingLevels.map((level) => (
                  <li key={level.name}>
                    <strong>{level.name}</strong>
                    <span>{level.amount}</span>
                    <span>{level.impact}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="details-grid">
              <PlaceholderNotice label="Campaign goal">{campaign.goalPlaceholder}</PlaceholderNotice>
              <PlaceholderNotice label="Payment details">{campaign.paymentPlaceholder}</PlaceholderNotice>
              <PlaceholderNotice label="Campaign dates">{campaign.datesPlaceholder}</PlaceholderNotice>
            </div>
            <p className="in-kind-note">
              In-kind gifts are also welcomed in the campaign pack, including paint, cement, roofing sheets, tiles,
              pavers, plants, labour and professional services. The receiving contact must be confirmed.
            </p>
          </section>

          <section className="section" id="community" aria-labelledby="community-title">
            <div className="section-heading">
              <span className="section-heading__mark" aria-hidden="true" />
              <div>
                <h2 id="community-title">A call to the whole community</h2>
                <p>Parishioners, Small Christian Communities, past parishioners, the Kabwata diaspora, well-wishers and businesses are invited to take part.</p>
              </div>
            </div>
            <div className="card-grid">
              <InfoCard icon="people" title="Small Christian Community challenge">
                The campaign pack invites SCCs to take part in a friendly fundraising challenge. The target and progress display need Parish Council confirmation.
                <p className="scc-list">{campaign.sccs.join(' · ')}</p>
              </InfoCard>
              <InfoCard icon="globe" title="Former altar servers and diaspora">
                Wherever life has taken you, the parish is inviting former altar servers, choir members, youth, vocation-club members and past parishioners to reconnect and support the place that helped form them.
              </InfoCard>
            </div>
            <div className="hashtag-row" aria-label="Campaign hashtags">
              <span>{campaign.hashtag}</span>
              <span>{campaign.parishHashtag}</span>
            </div>
            <PlaceholderNotice label="SCC target">{campaign.sccTargetPlaceholder}</PlaceholderNotice>
          </section>

          <section className="section" id="timeline" aria-labelledby="timeline-title">
            <div className="section-heading">
              <span className="section-heading__mark" aria-hidden="true" />
              <div>
                <h2 id="timeline-title">A campaign built together</h2>
                <p>These are the proposed campaign phases; dates and duration have not been confirmed.</p>
              </div>
            </div>
            <ol className="timeline">
              {campaign.timeline.map((item) => (
                <li key={item.phase}>
                  <span className="timeline__phase">{item.phase}</span>
                  <span>{item.detail}</span>
                </li>
              ))}
            </ol>
            <PlaceholderNotice label="Campaign schedule">{campaign.datesPlaceholder}</PlaceholderNotice>
          </section>

          <section className="section" id="details" aria-labelledby="details-title">
            <div className="section-heading">
              <span className="section-heading__mark" aria-hidden="true" />
              <div>
                <h2 id="details-title">Transparency and questions</h2>
                <p>The campaign pack proposes a dedicated account managed by the Parish Finance Committee, progress updates and a final report.</p>
              </div>
            </div>
            <div className="details-grid">
              <PlaceholderNotice label="Budget">{campaign.budgetPlaceholder}</PlaceholderNotice>
              <PlaceholderNotice label="Progress">{campaign.progressPlaceholder}</PlaceholderNotice>
              <PlaceholderNotice label="Contact">{campaign.contactPlaceholder}</PlaceholderNotice>
            </div>
            <div className="policy-placeholders">
              <PlaceholderNotice label="Update frequency">
                Progress update frequency: every [two weeks] in the campaign pack — Parish Council to confirm.
              </PlaceholderNotice>
              <PlaceholderNotice label="Surplus-use policy">{campaign.surplusPlaceholder}</PlaceholderNotice>
            </div>
            <div className="faq-list">
              {campaign.faqs.map((faq) => (
                <details key={faq.question}>
                  <summary>{faq.question}</summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </section>
        </main>

        <footer className="site-footer">
          <p>{campaign.campaignName} · {campaign.parishName} · {campaign.location}</p>
          <p className="site-footer__placeholder">{campaign.contactPlaceholder}</p>
          <p>{campaign.hashtag} {campaign.parishHashtag}</p>
        </footer>
      </div>
    </FluentProvider>
  )
}

export default App
