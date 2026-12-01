import { fireEvent, render, screen, within } from '@testing-library/react';
import ThisStudentTable from './ThisStudentTable';
import StudentReviews from './StudentReviews';

const student = {
  fullName: 'Alex Student',
  selectedCourses: ['CS100', 'CS101'],
  courses: [
    {
      course: 'CS100',
      attendance: '70%',
      grade: 'D',
      status: 'Warning',
      plan: 'Meet with advisor',
    },
    {
      course: 'CS101',
      attendance: '90%',
      grade: 'A',
      status: 'On Track',
      plan: 'Continue current study plan',
    },
  ],
};

test('collects at-risk courses in one advising review plan', () => {
  render(
    <ThisStudentTable
      student={student}
      searchTerm=""
      setSearchTerm={jest.fn()}
    />
  );

  expect(screen.getAllByRole('button', { name: 'Add to Cart' })).toHaveLength(
    1
  );

  fireEvent.click(screen.getByRole('button', { name: 'Add to Cart' }));

  const planItem = screen.getByRole('listitem');
  expect(within(planItem).getByText(/CS100/)).toBeInTheDocument();

  fireEvent.click(within(planItem).getByRole('button', { name: 'Remove' }));
  expect(screen.getByText('No at-risk courses added yet.')).toBeInTheDocument();
});

test('shows only student review messages in a list', () => {
  render(
    <StudentReviews
      reviews={[
        { review: 'It was really useful', date: '2026-01-01' },
        { review: 'I got useful info and new ways to study', date: '2026-01-02' },
      ]}
    />
  );

  const items = screen.getAllByRole('listitem');
  expect(items.map((item) => item.textContent)).toEqual([
    'It was really useful',
    'I got useful info and new ways to study',
  ]);
});
