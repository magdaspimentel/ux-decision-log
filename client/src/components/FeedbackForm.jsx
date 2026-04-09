import { useState } from "react";
import { useAppContext } from "../context/AppContext";

const DEFAULT_TAGS = ["usability", "bug", "feature-request", "navigation", "mobile"];

export function FeedbackForm() {
  const { addFeedback } = useAppContext();
  const [values, setValues] = useState({
    title: "",
    description: "",
    source: "Manual entry",
    tags: ["usability"],
  });
  const [submitting, setSubmitting] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  }

  function handleTagToggle(tag) {
    setValues((current) => {
      const hasTag = current.tags.includes(tag);
      return {
        ...current,
        tags: hasTag
          ? current.tags.filter((entry) => entry !== tag)
          : [...current.tags, tag],
      };
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);

    try {
      await addFeedback(values);
      setValues({
        title: "",
        description: "",
        source: "Manual entry",
        tags: ["usability"],
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="card">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Manual input</p>
          <h2>Add feedback</h2>
        </div>
      </div>

      <form className="stack" onSubmit={handleSubmit}>
        <label>
          Title
          <input
            name="title"
            placeholder="What issue did the user raise?"
            value={values.title}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Description
          <textarea
            name="description"
            placeholder="Add the raw user feedback or a quick summary."
            rows="4"
            value={values.description}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Source
          <input
            name="source"
            value={values.source}
            onChange={handleChange}
          />
        </label>

        <div>
          <p className="label">Tags</p>
          <div className="tag-list">
            {DEFAULT_TAGS.map((tag) => (
              <button
                key={tag}
                type="button"
                className={
                  values.tags.includes(tag) ? "tag-pill active" : "tag-pill"
                }
                onClick={() => handleTagToggle(tag)}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        <button className="button" type="submit" disabled={submitting}>
          {submitting ? "Saving..." : "Save feedback"}
        </button>
      </form>
    </section>
  );
}

