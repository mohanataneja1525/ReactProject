import { useMemo, useState } from "react";
import { Card, Empty, Modal } from "../components/UI";

// Initial values for a new note
const blankForm = {
  title: "",
  content: ""
};

export default function Notes({ data, setData }) {

  const [subject, setSubject] = useState("");
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(null);
  const [draft, setDraft] = useState(blankForm);

  // Get all unique subject names
  const subjects = [
    ...new Set(data.notes.map((note) => note.subject))
  ];

  const currentSubject = open?.subject;

  // Filter notes according to subject and search text
  const filteredNotes = useMemo(() => {

    return data.notes.filter((note) => {

      const matchesSubject =
        !currentSubject || note.subject === currentSubject;

      const matchesSearch =
        `${note.title} ${note.content}`
          .toLowerCase()
          .includes(search.toLowerCase());

      return matchesSubject && matchesSearch;
    });

  }, [data.notes, currentSubject, search]);

  // Add a new subject folder
  const addSubject = (e) => {
    e.preventDefault();

    const subjectName = subject.trim();

    if (subjectName && !subjects.includes(subjectName)) {

      setData((previousData) => ({
        ...previousData,
        notes: [
          ...previousData.notes,
          {
            id: crypto.randomUUID(),
            subject: subjectName,
            title: "",
            content: ""
          }
        ]
      }));
    }

    setSubject("");
  };

  // Save a new note
  const saveNote = (e) => {
    e.preventDefault();

    if (!draft.title.trim() || !currentSubject) {
      return;
    }

    const newNote = {
      id: crypto.randomUUID(),
      subject: currentSubject,
      ...draft
    };

    setData((previousData) => ({
      ...previousData,
      notes: [...previousData.notes, newNote]
    }));

    setDraft(blankForm);
    setOpen(null);
  };

  // Delete a note
  const deleteNote = (id) => {
    setData((previousData) => ({
      ...previousData,
      notes: previousData.notes.filter(
        (note) => note.id !== id
      )
    }));
  };

  return (
    <div>

      <div className="page-title">
        <div>
          <span className="eyebrow">KNOWLEDGE</span>
          <h2>My Notes</h2>
          <p className="muted">
            Keep notes separated by subject.
          </p>
        </div>
      </div>

      <div className="notes-layout">

        {/* Subject folders */}
        <aside className="folder-panel">

          <form onSubmit={addSubject} className="inline-form">

            <input
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="New subject"
            />

            <button>+</button>

          </form>

          <button
            className={!currentSubject ? "folder active-folder" : "folder"}
            onClick={() => setOpen(null)}
          >
            📚 All Notes
          </button>

          {subjects.map((subjectName) => (

            <button
              key={subjectName}
              className={
                currentSubject === subjectName
                  ? "folder active-folder"
                  : "folder"
              }
              onClick={() => setOpen({ subject: subjectName })}
            >
              📁 {subjectName}
            </button>

          ))}

        </aside>

        {/* Notes list */}
        <Card>

          <div className="card-head">

            <div>
              <h3>{currentSubject || "All Notes"}</h3>
              <span className="muted">
                {filteredNotes.length} notes
              </span>
            </div>

            <div className="inline-form">

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search notes"
              />

              {currentSubject && (
                <button
                  className="primary-btn"
                  onClick={() => {
                    setDraft(blankForm);
                    setOpen({
                      subject: currentSubject,
                      new: true
                    });
                  }}
                >
                  + Note
                </button>
              )}

            </div>

          </div>

          {filteredNotes.filter((note) => note.title).length > 0 ? (

            filteredNotes
              .filter((note) => note.title)
              .map((note) => (

                <article className="note-row" key={note.id}>

                  <div onClick={() => setOpen(note)}>

                    <strong>{note.title}</strong>

                    <p>{note.content.slice(0, 140)}</p>

                    <small>{note.subject}</small>

                  </div>

                  <button onClick={() => deleteNote(note.id)}>
                    Delete
                  </button>

                </article>

              ))

          ) : (

            <Empty
              text={
                currentSubject
                  ? "No notes in this subject."
                  : "Create a subject folder to begin."
              }
            />

          )}

        </Card>

      </div>

      {/* Modal for creating a new note */}
      {open?.new && (

        <Modal
          title={`New note · ${currentSubject}`}
          onClose={() => setOpen(null)}
        >

          <form onSubmit={saveNote} className="modal-form">

            <label>
              Title

              <input
                value={draft.title}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    title: e.target.value
                  })
                }
              />
            </label>

            <label>
              Content

              <textarea
                rows="10"
                value={draft.content}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    content: e.target.value
                  })
                }
              />
            </label>

            <button className="primary-btn">
              Save note
            </button>

          </form>

        </Modal>

      )}

      {/* Modal for viewing a saved note */}
      {open?.id && (

        <Modal
          title={open.title}
          onClose={() => setOpen(null)}
        >

          <div className="note-content">

            <small>{open.subject}</small>

            <p>
              {open.content || "This note is empty."}
            </p>

          </div>

        </Modal>

      )}

    </div>
  );
}
