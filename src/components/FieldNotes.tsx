import Icon from '@/components/Icon';
import TechList from '@/components/TechList';
import { portfolio } from '@/data/portfolio';

export default function FieldNotes() {
  return (
    <section className="section section-tint" id="approach" aria-labelledby="approach-title">
      <div className="container split">
        <header className="section-heading">
          <h2 id="approach-title">How I work through hard problems</h2>
          <p>
            Five problems that come up in almost every serious mobile app, and how I approach them. Client details are
            left out.
          </p>
        </header>
        <div className="notes">
          {portfolio.fieldNotes.map((note, index) => (
            <details className="note" key={note.id} open={index === 0}>
              <summary>
                <h3>{note.title}</h3>
                <Icon name="plus" />
              </summary>
              <div className="note-body">
                <h4>The problem</h4>
                <p>{note.problem}</p>
                <h4>My approach</h4>
                <p>{note.approach}</p>
                <p className="note-takeaway">{note.takeaway}</p>
                <TechList items={note.technologies} label={`${note.title} technologies`} />
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
