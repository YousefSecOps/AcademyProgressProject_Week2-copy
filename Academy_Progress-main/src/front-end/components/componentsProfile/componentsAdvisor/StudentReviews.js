function StudentReviews({ reviews = [] }) {
  return (
    <section className="student-reviews">
      <h2>Student Reviews</h2>

      {reviews.length === 0 ? (
        <p>No student reviews yet.</p>
      ) : (
        <ul>
          {reviews.map((item, index) => (
            <li key={item._id || `${item.date || 'review'}-${index}`}>
              {item.review}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default StudentReviews;
