function AddToCart({ courses, onRemoveCourse }) {
  return (
    <section className="advising-plan">
      <h2>Advising Review Plan</h2>

      {courses.length === 0 ? (
        <p>No at-risk courses added yet.</p>
      ) : (
        <ul>
          {courses.map((course) => (
            <li key={course.course}>
              <span>
                <strong>{course.course}</strong> — {course.status}
              </span>
              <button
                type="button"
                onClick={() => onRemoveCourse(course.course)}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default AddToCart;
