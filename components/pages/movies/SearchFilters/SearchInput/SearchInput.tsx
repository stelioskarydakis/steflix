"use client";

import { Input } from "@/components/ui/input";
import { useMoviesFilter } from "@/contexts/MoviesFilterContext";
import { X } from "lucide-react";
import styles from "./SearchInput.module.css";

const SearchInput = () => {
  const { searchInput, setSearchInput } = useMoviesFilter();

  return (
    <div className={styles.search}>
      <div className={styles.searchWrapper}>
        <Input
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          placeholder="Search for a movie title…"
          aria-label="Search movies"
          className={styles.searchInput}
        />
        {searchInput.length > 0 && (
          <button
            type="button"
            onClick={() => setSearchInput("")}
            className={styles.searchClear}
            aria-label="Clear search"
          >
            <X className={styles.searchClearIcon} aria-hidden />
          </button>
        )}
      </div>
    </div>
  );
};

export default SearchInput;
