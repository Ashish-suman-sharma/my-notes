import { useState, useMemo } from "react";
import placesDataRaw from "@assets/dataset_crawler-google-places_2026-05-09_03-30-29-071_1778297527143.json";
import { Filters } from "@/components/Filters";
import { PlaceCard } from "@/components/PlaceCard";

// Parse the JSON. Assuming it's an array of place objects.
const placesData = placesDataRaw as any[];

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOption, setSortOption] = useState("rating");
  const [cityFilter, setCityFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");

  const uniqueCities = useMemo(() => {
    const cities = new Set(placesData.map(p => p.city).filter(Boolean));
    return Array.from(cities).sort();
  }, []);

  const uniqueCategories = useMemo(() => {
    const categories = new Set(placesData.map(p => p.categoryName).filter(Boolean));
    return Array.from(categories).sort();
  }, []);

  const filteredAndSortedPlaces = useMemo(() => {
    let result = [...placesData];

    // Search filter
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        p => (p.title && p.title.toLowerCase().includes(q)) || 
             (p.city && p.city.toLowerCase().includes(q))
      );
    }

    // City filter
    if (cityFilter !== "all") {
      result = result.filter(p => p.city === cityFilter);
    }

    // Category filter
    if (categoryFilter !== "all") {
      result = result.filter(p => p.categoryName === categoryFilter);
    }

    // Sort
    result.sort((a, b) => {
      if (sortOption === "rating") {
        const scoreA = a.totalScore ?? -1;
        const scoreB = b.totalScore ?? -1;
        return scoreB - scoreA;
      } else if (sortOption === "reviews") {
        const revA = a.reviewsCount ?? -1;
        const revB = b.reviewsCount ?? -1;
        return revB - revA;
      } else if (sortOption === "name") {
        return (a.title || "").localeCompare(b.title || "");
      }
      return 0;
    });

    return result;
  }, [searchQuery, sortOption, cityFilter, categoryFilter]);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/20 selection:text-primary">
      <header className="border-b border-border bg-sidebar sticky top-0 z-10">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-md bg-primary flex items-center justify-center">
              <span className="font-bold text-primary-foreground tracking-tight">R</span>
            </div>
            <h1 className="text-xl font-bold tracking-tight text-foreground">
              Recruit<span className="text-muted-foreground">Directory</span>
            </h1>
          </div>
          <div className="text-sm text-muted-foreground" data-testid="text-total-count">
            <span className="text-foreground font-medium">{filteredAndSortedPlaces.length}</span> agencies found
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <Filters 
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          sortOption={sortOption}
          setSortOption={setSortOption}
          cityFilter={cityFilter}
          setCityFilter={setCityFilter}
          categoryFilter={categoryFilter}
          setCategoryFilter={setCategoryFilter}
          uniqueCities={uniqueCities}
          uniqueCategories={uniqueCategories}
        />

        {filteredAndSortedPlaces.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAndSortedPlaces.map((place, index) => (
              <PlaceCard key={place.url || index} place={place} index={index} />
            ))}
          </div>
        ) : (
          <div className="py-20 text-center flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
              <span className="text-muted-foreground font-medium">No results</span>
            </div>
            <h2 className="text-xl font-medium text-foreground mb-2">No agencies found</h2>
            <p className="text-muted-foreground max-w-md mx-auto">
              We couldn't find any agencies matching your current filters. Try adjusting your search query or clearing some filters.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
