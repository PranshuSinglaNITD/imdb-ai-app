import { render, screen } from '@testing-library/react';
import MovieCard from '../app/components/MovieCard';

const mockMovie = {
  title: "The Matrix",
  poster: "https://example.com/matrix.jpg",
  year: "1999",
  rating: "8.7",
  plot: "A computer hacker learns from mysterious rebels about the true nature of his reality.",
  cast: ["Keanu Reeves", "Laurence Fishburne"],
  aiSummary: "Audiences loved the visuals.",
  sentimentClassification: "positive"
};

describe('MovieCard Component', () => {
  it('renders movie details correctly', () => {
    render(<MovieCard movie={mockMovie} />);
    expect(screen.getByText('The Matrix')).toBeInTheDocument();
    expect(screen.getByText('(1999)')).toBeInTheDocument();
    expect(screen.getByText('★ 8.7')).toBeInTheDocument();
  });

  it('renders sentiment correctly', () => {
    render(<MovieCard movie={mockMovie} />);
    expect(screen.getByText('positive')).toBeInTheDocument();
    expect(screen.getByText(/"Audiences loved the visuals."/)).toBeInTheDocument();
  });
});