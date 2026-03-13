"use client"

import { useState } from "react"
import { ArrowDownNarrowWide, ArrowUpNarrowWide, ChevronDown } from "lucide-react"

import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { filterActors, filterYears, type SortOrder } from "@/data/mock-filters"
import CategoriesOptions from "../CategoriesOptions/CategoriesOptions"
import FiltersModal from "../FiltersModal/FiltersModal"
import styles from "./SearchFilters.module.css"

const SearchFilters = () => {
  const [query, setQuery] = useState("")
  const [year, setYear] = useState<string>("")
  const [actor, setActor] = useState<string>("")
  const [yearOpen, setYearOpen] = useState(false)
  const [actorOpen, setActorOpen] = useState(false)
  const [yearSortOrder, setYearSortOrder] = useState<SortOrder>("asc")
  const [nameSortOrder, setNameSortOrder] = useState<SortOrder>("asc")

  const filtersPanel = (
    <>
      <div className={styles.controls}>
        <div className={styles.dropdownGroup}>
          <Popover open={yearOpen} onOpenChange={setYearOpen}>
            <PopoverTrigger
              id="search-filters-year-trigger"
              className={`${styles.dropdownTrigger} ${styles.yearTrigger}`}
              aria-label="Filter by year"
            >
              <span className={styles.dropdownItemLabel}>
                {year === "" ? "All years" : year}
              </span>
              <ChevronDown className={styles.dropdownTriggerChevron} />
            </PopoverTrigger>
            <PopoverContent
              align="start"
              className={`${styles.dropdownContent} ${styles.yearContent}`}
            >
              <div className={styles.dropdownList}>
                <button
                  type="button"
                  className={styles.dropdownItem}
                  onClick={() => {
                    setYear("")
                    setYearOpen(false)
                  }}
                >
                  <span className={styles.dropdownItemLabel}>All years</span>
                </button>
                {filterYears.map((y) => (
                  <button
                    key={y}
                    type="button"
                    className={styles.dropdownItem}
                    onClick={() => {
                      setYear(String(y))
                      setYearOpen(false)
                    }}
                  >
                    <span className={styles.dropdownItemLabel}>{y}</span>
                  </button>
                ))}
              </div>
            </PopoverContent>
          </Popover>

          <Popover open={actorOpen} onOpenChange={setActorOpen}>
            <PopoverTrigger
              id="search-filters-cast-trigger"
              className={`${styles.dropdownTrigger} ${styles.castTrigger}`}
              aria-label="Filter by cast member"
            >
              <span className={styles.dropdownItemLabel}>
                {actor === "" ? "All cast" : actor}
              </span>
              <ChevronDown className={styles.dropdownTriggerChevron} />
            </PopoverTrigger>
            <PopoverContent
              align="start"
              className={`${styles.dropdownContent} ${styles.castContent}`}
            >
              <div className={styles.dropdownList}>
                <button
                  type="button"
                  className={styles.dropdownItem}
                  onClick={() => {
                    setActor("")
                    setActorOpen(false)
                  }}
                >
                  <span className={styles.dropdownItemLabel}>All cast</span>
                </button>
                {filterActors.map((name) => (
                  <button
                    key={name}
                    type="button"
                    className={styles.dropdownItem}
                    onClick={() => {
                      setActor(name)
                      setActorOpen(false)
                    }}
                  >
                    <span className={styles.dropdownItemLabel}>{name}</span>
                  </button>
                ))}
              </div>
            </PopoverContent>
          </Popover>
        </div>

        <div className={styles.sort}>
          <div className={styles.sortGroup}>
            <span className={styles.sortLabel}>Sort by Year</span>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() =>
                setYearSortOrder((prev) => (prev === "asc" ? "desc" : "asc"))
              }
              aria-label={
                yearSortOrder === "asc"
                  ? "Sort by year ascending (oldest to newest)"
                  : "Sort by year descending (newest to oldest)"
              }
              className={styles.sortButton}
            >
              {yearSortOrder === "asc" ? (
                <>
                  <ArrowUpNarrowWide className={styles.sortIcon} />
                  <span className={styles.sortButtonLabel}>Asc</span>
                </>
              ) : (
                <>
                  <ArrowDownNarrowWide className={styles.sortIcon} />
                  <span className={styles.sortButtonLabel}>Desc</span>
                </>
              )}
            </Button>
          </div>

          <div className={styles.sortGroup}>
            <span className={styles.sortLabel}>Sort by Name</span>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() =>
                setNameSortOrder((prev) => (prev === "asc" ? "desc" : "asc"))
              }
              aria-label={
                nameSortOrder === "asc"
                  ? "Sort by name ascending (A to Z)"
                  : "Sort by name descending (Z to A)"
              }
              className={styles.sortButton}
            >
              {nameSortOrder === "asc" ? (
                <>
                  <ArrowUpNarrowWide className={styles.sortIcon} />
                  <span className={styles.sortButtonLabel}>Asc</span>
                </>
              ) : (
                <>
                  <ArrowDownNarrowWide className={styles.sortIcon} />
                  <span className={styles.sortButtonLabel}>Desc</span>
                </>
              )}
            </Button>
          </div>
        </div>
        </div>
    </>
  )

  const modalContent = (
    <div className={styles.modalFiltersInner}>{filtersPanel}</div>
  )

  return (
    <section className={styles.filters} aria-label="Search and filter movies">
      <div className={styles.filtersHeader}>
        <div className={styles.filtersHeaderRow}>
          <div className={styles.search}>
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search for a movie title…"
              aria-label="Search movies"
              className={styles.searchInput}
            />
          </div>

          <div className={styles.inlineFilters}>{filtersPanel}</div>

          <div className={styles.modalFilters}>
            <FiltersModal>{modalContent}</FiltersModal>
          </div>
        </div>
      </div>

      <div className={styles.filtersBody}>
        <CategoriesOptions />
      </div>
    </section>
  )
}

export default SearchFilters

