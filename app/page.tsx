import { SiteBehaviors } from "../components/site-behaviors";

export default function HomePage() {
  return (
    <>
      <SiteBehaviors />
<nav className="navbar">
      <div className="navbar-container">
        <a className="brand" href="#top">Nabajyoti Majumdar</a>
        <div className="nav-links" id="nav-links">
          <a href="#top">Home</a>
          <a href="#projects">Projects</a>
          <a href="#personal">Personal</a>
          <a href="#experience">Experience</a>
          <a href="#certificate">Certificate</a>
          <a href="#contact">Contact</a>
        </div>
        <button
          className="menu-toggle"
          id="menu-toggle"
          type="button"
          aria-label="Toggle menu"
          aria-expanded="false"
          aria-controls="nav-links"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>

    <header className="hero-section" id="top">
      <div className="hero-text">
        <h1>
          Hi, I'm<br />
          <span className="typing-name" aria-label="Nabajyoti Majumdar"></span>
        </h1>
        <p id="hero-subhead">Software Engineer</p>
        <p id="hero-description">
          I build backend systems that stay up when the traffic does not.
          Distributed services, Kafka, and the reliability work behind real
          launches.
        </p>
        <div className="hero-buttons">
          <button id="hero-button1" type="button">View my work</button>
          <button id="hero-button2" type="button">Contact</button>
        </div>
        <div className="social-links">
          <a
            href="https://github.com/blackenwhite"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true">
              <path
                d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.79-.26.79-.58v-2.23c-3.34.73-4.03-1.42-4.03-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.49 1 .11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6.01 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.25 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.82 1.1.82 2.22v3.29c0 .32.19.7.8.58A12 12 0 0 0 24 12c0-6.63-5.37-12-12-12z"
              />
            </svg>
          </a>
          <a
            href="https://www.linkedin.com/in/nabajyoti-majumdar-746884135/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true">
              <path
                d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.46C23.2 24 24 23.23 24 22.27V1.73C24 .77 23.2 0 22.23 0z"
              />
            </svg>
          </a>
          <a href="mailto:navajm98@gmail.com" aria-label="Email">
            <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true">
              <path
                d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5L4 8V6l8 5 8-5v2z"
              />
            </svg>
          </a>
        </div>
      </div>
      <img
        className="hero-image"
        src="/assassins_creed.jpeg"
        width="443"
        height="692"
        alt="Assassin's Creed character in a white hood and red sash"
      />
    </header>

    <hr />

    <section className="tools-section reveal" aria-label="Tools">
      <h2>Tools</h2>
      <div className="tools-wrapper">
        <div className="tools-track">
          <ul className="tools-list">
            <li>Java</li>
            <li>C++</li>
            <li>Python</li>
            <li>Spring Boot</li>
            <li>Kafka</li>
            <li>SQL</li>
            <li>DynamoDB</li>
            <li>OpenSearch</li>
            <li>AWS</li>
            <li>Docker</li>
            <li>Terraform</li>
            <li>Grafana</li>
          </ul>
          <ul className="tools-list" aria-hidden="true">
            <li>Java</li>
            <li>C++</li>
            <li>Python</li>
            <li>Spring Boot</li>
            <li>Kafka</li>
            <li>SQL</li>
            <li>DynamoDB</li>
            <li>OpenSearch</li>
            <li>AWS</li>
            <li>Docker</li>
            <li>Terraform</li>
            <li>Grafana</li>
          </ul>
        </div>
      </div>
    </section>

    <hr />

    <section className="works" id="projects">
      <h2 className="reveal">My work</h2>
      <article className="project-feature reveal">
        <p className="project-company">Uber</p>
        <h3>Deal Drops Promotions</h3>
        <p>
          Timers, sold-out states, signposts, and badges at 10K peak QPS.
          $11M order value across 350K orders.
        </p>
      </article>
      <div className="project-grid">
        <article className="project-card reveal">
          <p className="project-company">Uber</p>
          <h3>Sephora Tiered Loyalty Offers</h3>
          <p>
            Tier-specific offers for Rouge, VIB, and Insider. About $1M in
            sales across 50K orders.
          </p>
        </article>
        <article className="project-card reveal">
          <p className="project-company">Uber</p>
          <h3>One Glance Comprehension</h3>
          <p>
            Item pricing, offers, ratings, and nutrition across 16+ countries
            and 2,100+ scenarios.
          </p>
        </article>
        <article className="project-card reveal">
          <p className="project-company">Uber</p>
          <h3>Slack on-call assistant</h3>
          <p>
            An assistant that suggests the owning team and a first diagnosis,
            so primary and secondary on-call spend less time on triage.
          </p>
        </article>
        <article className="project-card reveal">
          <p className="project-company">Atlassian</p>
          <h3>Data-quality pipelines</h3>
          <p>
            Detection cut from 4+ hours to under 30 minutes for products with
            4.5M MAU, and compliance pipelines over 750M+ daily events.
          </p>
        </article>
        <article className="project-card reveal">
          <p className="project-company">SAP Labs</p>
          <h3>Notifications runtime</h3>
          <p>
            Kafka processing and a Spring Boot runtime for cross-platform
            notifications, part of a 40% NPS rise.
          </p>
        </article>
      </div>
    </section>

    <hr />

    <section className="works" id="personal">
      <h2 className="reveal">Personal projects</h2>
      <a
        className="project-feature reveal"
        href="https://github.com/blackenwhite/JV/tree/main/projects/system-design-arpit-bh/src/main/java/com/nabajyoti/systemdesign/week6/lsm/"
        target="_blank"
        rel="noopener noreferrer"
      >
        <p className="project-company">Java</p>
        <h3>LSM store</h3>
        <p>
          An integer-key store returns a write only after a shared commit-log
          force. A durability test checks that a returned write is still there
          after open, without a flush. get and range read the memtables and
          sorted runs from newest to oldest, and delete writes a tombstone.
        </p>
      </a>
      <div className="project-grid">
        <a
          className="project-card reveal"
          href="https://github.com/blackenwhite/JV/tree/main/projects/system-design-arpit-bh/src/main/java/com/nabajyoti/systemdesign/week7/kafkabrokerpg/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <p className="project-company">Java</p>
          <h3>Kafka-like broker with Postgres</h3>
          <p>
            An in-process broker stores topics, records, partitions, offsets,
            and consumer positions in Postgres. A producer appends records by
            key. A consumer reads from a chosen offset and commits the next
            one, so a crash before that commit can deliver the record again.
          </p>
        </a>
        <a
          className="project-card reveal"
          href="https://github.com/blackenwhite/JV/tree/main/projects/system-design-arpit-bh/src/main/java/com/nabajyoti/systemdesign/week6/bloom/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <p className="project-company">Java</p>
          <h3>Counting Bloom filter</h3>
          <p>
            The filter takes a configurable slot count and hash count, and it
            hashes with Rabin-Karp double hashing. Each counter is 4 bits and
            holds a value from 0 to 15. A delete decrements those counters and
            does not add a false negative.
          </p>
        </a>
        <a
          className="project-card reveal"
          href="https://github.com/blackenwhite/JV/tree/main/Rustom/system-design-arpit-bh/week5/multithreadedtcp"
          target="_blank"
          rel="noopener noreferrer"
        >
          <p className="project-company">Rust</p>
          <h3>Multi-threaded TCP servers</h3>
          <p>
            Three TCP servers answer ping with pong. One handles a single
            connection on one thread, one uses an operating system thread per
            connection, and one uses one thread with epoll for many
            connections. The epoll server needs Linux, so it is compiled and
            tested in a Linux Docker container.
          </p>
        </a>
        <a
          className="project-card reveal"
          href="https://github.com/blackenwhite/JV/tree/main/projects/system-design-arpit-bh/src/main/java/com/nabajyoti/systemdesign/week6/gfs/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <p className="project-company">Java</p>
          <h3>In-memory Google File System</h3>
          <p>
            The master tracks ordered chunk handles and which chunkservers hold
            each chunk. Reads that cross a chunk boundary come back as one
            contiguous array. Writes go through one primary so every replica
            matches, and appends pad the current chunk so a record stays whole.
          </p>
        </a>
        <a
          className="project-card reveal"
          href="https://github.com/blackenwhite/JV/tree/main/projects/system-design-arpit-bh/src/main/java/com/nabajyoti/systemdesign/week4/toycdn/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <p className="project-company">Java</p>
          <h3>Toy CDN</h3>
          <p>
            An edge on port 8081 stores origin responses in memory, each with a
            time to live. It revalidates with an ETag, can receive HTTP 304,
            and can purge a stored response. curl prints X-Cache values of HIT,
            MISS, and REVALIDATED.
          </p>
        </a>
        <a
          className="project-card reveal"
          href="https://github.com/blackenwhite/JV/tree/main/projects/system-design-arpit-bh/src/main/java/com/nabajyoti/systemdesign/week4/cdnfailover/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <p className="project-company">Java</p>
          <h3>CDN failover</h3>
          <p>
            Two origins serve the same site, and one CDN process routes by the
            Host header for cdn-a.localhost and cdn-b.localhost. A backend puts
            an 80/20 CDN URL in the response. That split is weighted URL
            selection, not health-check failover.
          </p>
        </a>
        <a
          className="project-card reveal"
          href="https://github.com/blackenwhite/JV/tree/main/projects/system-design-arpit-bh/src/main/java/com/nabajyoti/systemdesign/week4/unreadmessages/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <p className="project-company">Java</p>
          <h3>Unread message indicator</h3>
          <p>
            Unread count is a COUNT(*) at read time over 1 million messages,
            filtered by recipient, conversation, and read_at IS NULL. The same
            query was about 40 ms with only the primary key, about 2.2 ms with
            three single-column indexes, and about 0.05 ms with one composite
            index. Those times were not all measured the same way, so the
            result is the direction, not one ratio.
          </p>
        </a>
        <a
          className="project-card reveal"
          href="https://github.com/blackenwhite/JV/tree/main/projects/system-design-arpit-bh/src/main/java/com/nabajyoti/systemdesign/week1/db/sharding/prototype/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <p className="project-company">Java</p>
          <h3>PostgreSQL sharding prototype</h3>
          <p>
            The prototype routes users across two PostgreSQL shards. Reads are
            a parallel scatter-gather across those shards.
          </p>
        </a>
        <a
          className="project-card reveal"
          href="https://github.com/blackenwhite/JV/tree/main/projects/system-design-arpit-bh/src/main/java/com/nabajyoti/systemdesign/week3/postgressharding/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <p className="project-company">Java</p>
          <h3>PostgreSQL sharding lab</h3>
          <p>
            The lab creates logical PostgreSQL databases with the same users,
            profiles, and posts schemas, then routes a query to a shard. It
            also shows schema drift, where one shard schema does not match the
            others. A second server migrates a shard with pg_dump and
            pg_restore, and that path is compared with a slower row by row
            migration.
          </p>
        </a>
        <a
          className="project-card reveal"
          href="https://github.com/blackenwhite/JV/tree/main/projects/system-design-arpit-bh/src/main/java/com/nabajyoti/systemdesign/week1/mysql/replica/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <p className="project-company">Java</p>
          <h3>MySQL primary and read replica</h3>
          <p>
            The prototype sets up replication with global transaction
            identifiers. The primary takes writes. The replica serves read-only
            queries.
          </p>
        </a>
        <a
          className="project-card reveal"
          href="https://github.com/blackenwhite/JV/tree/main/projects/system-design-arpit-bh/src/main/java/com/nabajyoti/systemdesign/week2/neo4j/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <p className="project-company">Java</p>
          <h3>Neo4j ingest and pagination</h3>
          <p>
            A Java driver demo loads Person nodes and FOLLOWS edges in batches.
            It pages one user's follow list with SKIP and LIMIT, and again with
            a cursor. Docker Compose runs Neo4j for the demo.
          </p>
        </a>
        <a
          className="project-card reveal"
          href="https://github.com/blackenwhite/JV/tree/main/projects/system-design-arpit-bh/src/main/java/com/nabajyoti/systemdesign/week2/dynamodb/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <p className="project-company">Java</p>
          <h3>DynamoDB on Postgres</h3>
          <p>
            One DynamoDB table is one Postgres table. The primary key is the
            partition key plus the sort key, and the other attributes sit in
            jsonb. Local and global secondary indexes are extra tables written
            in the same transaction, so a query can sort by status or span
            customers.
          </p>
        </a>
        <a
          className="project-card reveal"
          href="https://github.com/blackenwhite/JV/tree/main/projects/system-design-arpit-bh/src/main/java/com/nabajyoti/systemdesign/week5/bitcask/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <p className="project-company">Java</p>
          <h3>Bitcask</h3>
          <p>
            A single-threaded append-only store writes each put to the active
            log and serves get from an in-memory keydir. delete appends a
            tombstone, and startup truncates a partial record at the end of
            the newest log. merge copies only live records out of closed files,
            then deletes those files.
          </p>
        </a>
        <a
          className="project-card reveal"
          href="https://github.com/blackenwhite/JV/tree/main/projects/system-design-arpit-bh/src/main/java/com/nabajyoti/systemdesign/week3/s3presign/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <p className="project-company">Java</p>
          <h3>S3 pre-signed URL</h3>
          <p>
            A Signature Version 4 signer puts the signature in the query string
            and prints PUT and GET URLs for a local MinIO bucket. It does not
            use the AWS SDK or an AWS account. curl uploads and downloads
            through those URLs, and one GET URL expires after 5 seconds.
          </p>
        </a>
        <a
          className="project-card reveal"
          href="https://github.com/blackenwhite/JV/tree/main/projects/system-design-arpit-bh/src/main/java/com/nabajyoti/systemdesign/week2/broadcast/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <p className="project-company">Java</p>
          <h3>Redis broadcast</h3>
          <p>
            Each ChatServer publishes a typed line to the broadcast channel,
            and every other running server prints that line. Servers connect
            only to Redis. They do not open connections to each other.
          </p>
        </a>
        <a
          className="project-card reveal"
          href="https://github.com/blackenwhite/JV/tree/main/projects/system-design-arpit-bh/src/main/java/com/nabajyoti/systemdesign/week3/snowflake/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <p className="project-company">Java</p>
          <h3>Snowflake IDs</h3>
          <p>
            A plain Java HTTP API builds each id on this machine from a
            timestamp, a worker id, and a sequence. The ids are unique and sort
            by time, and the API does not call a database for each id. The
            package handles concurrent callers, clock rollback, worker
            coordination, and sequence rollover.
          </p>
        </a>
      </div>
    </section>

    <hr />

    <section className="timeline-section reveal" id="experience">
      <h2>Experience</h2>
      <div className="timeline-container">
        <article className="timeline-item">
          <div className="timeline-date">Nov 2025 to Present</div>
          <div className="timeline-content">
            <h3>Software Engineer II</h3>
            <p className="timeline-place">Uber, Bengaluru</p>
            <p>
              Deal Drops, Sephora loyalty, One Glance, Poland Omnibus
              disclaimers, and the Slack assistant.
            </p>
          </div>
        </article>
        <article className="timeline-item">
          <div className="timeline-date">Dec 2024 to Oct 2025</div>
          <div className="timeline-content">
            <h3>Software Engineer II</h3>
            <p className="timeline-place">Atlassian, Bengaluru</p>
            <p>
              Incident signals (40% faster response), FDS bootstrap retry (30%
              less manual work, 2 weeks faster rollout), SignalFx and
              OpenSearch data quality, and intern mentoring through to
              conversion.
            </p>
          </div>
        </article>
        <article className="timeline-item">
          <div className="timeline-date">Jul 2021 to Oct 2024</div>
          <div className="timeline-content">
            <h3>Software Developer II</h3>
            <p className="timeline-place">SAP Labs, Bengaluru</p>
            <p>
              Kafka notifications, a HANA datasource cache (50% faster reads),
              and tenant package import and export.
            </p>
          </div>
        </article>
        <article className="timeline-item">
          <div className="timeline-date">Jul 2017 to May 2021</div>
          <div className="timeline-content">
            <h3>Bachelor of Technology</h3>
            <p className="timeline-place">
              Indian Institute of Technology Bombay, Mumbai
            </p>
          </div>
        </article>
      </div>
    </section>

    <hr />

    <section className="timeline-section reveal" id="certificate">
      <h2>Certifications</h2>
      <p className="empty-note">This section is empty for now.</p>
    </section>

    <hr />

    <section className="contact-section reveal" id="contact">
      <h2>Let's work together</h2>
      <p className="contact-subtext">
        If you are hiring for backend work, or you want to talk through a
        system, write me.
      </p>
      <a className="contact-email" href="mailto:navajm98@gmail.com">
        navajm98@gmail.com
      </a>
    </section>

    <footer className="site-footer">
      <div className="footer-left">
        <p>Open to backend roles.</p>
        <p>Distributed systems, services, and the path to production.</p>
      </div>
      <div className="footer-right">
        <p>New York</p>
        <p>© 2026 Nabajyoti Majumdar</p>
      </div>
    </footer>
    </>
  );
}
