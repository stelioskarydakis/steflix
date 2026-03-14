import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import CarouselItem from "./CarouselItem";
import type { Movie } from "@/types/movie";

const mockMovie: Movie = {
  id: 42,
  title: "Test Movie",
  year: 2024,
  genre: ["Action"],
  rating: 8.5,
  thumbnail: "https://example.com/poster.jpg",
  video_url: "https://example.com/video.m3u8",
  duration: 120,
  description: "A test movie.",
  cast: ["Actor One"],
  watchProgress: 0,
};

vi.mock("next/image", () => ({
  default: ({
    src,
    alt,
    fill: _fill,
    ...props
  }: {
    src: string;
    alt: string;
    fill?: boolean;
    [key: string]: unknown;
  }) => <img src={src} alt={alt} data-testid="carousel-image" {...props} />,
}));

const mockGetProgress = vi.fn();
vi.mock("@/hooks/useWatchHistory", () => ({
  useWatchHistory: () => ({
    getProgress: mockGetProgress,
  }),
}));

describe("CarouselItem", () => {
  beforeEach(() => {
    mockGetProgress.mockReturnValue(0);
  });

  it("renders movie title and thumbnail with correct content", () => {
    render(<CarouselItem movie={mockMovie} />);

    expect(screen.getByText("Test Movie")).toBeInTheDocument();
    const img = screen.getByTestId("carousel-image");
    expect(img).toHaveAttribute("src", expect.stringContaining("poster.jpg"));
    expect(img).toHaveAttribute("alt", "Test Movie");
  });

  it("shows progress bar when showProgressBar is true and progress > 0", () => {
    mockGetProgress.mockReturnValue(45);

    render(<CarouselItem movie={mockMovie} showProgressBar />);

    const progressBar = screen.getByRole("progressbar", {
      name: "Watch progress: 45%",
    });
    expect(progressBar).toBeInTheDocument();
    expect(progressBar).toHaveAttribute("aria-valuenow", "45");
  });

  it("hides progress bar when showProgressBar is false", () => {
    mockGetProgress.mockReturnValue(50);

    render(<CarouselItem movie={mockMovie} showProgressBar={false} />);

    expect(
      screen.queryByRole("progressbar", { name: /Watch progress/ }),
    ).not.toBeInTheDocument();
  });

  it("hides progress bar when showProgressBar is true but progress is 0", () => {
    mockGetProgress.mockReturnValue(0);

    render(<CarouselItem movie={mockMovie} showProgressBar />);

    expect(
      screen.queryByRole("progressbar", { name: /Watch progress/ }),
    ).not.toBeInTheDocument();
  });
});
