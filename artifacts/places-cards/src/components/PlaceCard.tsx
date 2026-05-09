import { motion } from "framer-motion";
import { Star, MapPin, Phone, Globe, ExternalLink } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface PlaceData {
  title: string;
  totalScore: number | null;
  reviewsCount: number | null;
  street: string;
  city: string;
  state: string | null;
  countryCode: string;
  website: string;
  phone: string;
  categories: string[];
  url: string;
  categoryName: string;
}

interface PlaceCardProps {
  place: PlaceData;
  index: number;
}

export function PlaceCard({ place, index }: PlaceCardProps) {
  const {
    title,
    totalScore,
    reviewsCount,
    street,
    city,
    state,
    countryCode,
    website,
    phone,
    categories,
    url,
    categoryName
  } = place;

  const displayAddress = [street, city, state, countryCode].filter(Boolean).join(", ");
  
  const maxVisibleCategories = 3;
  const visibleCategories = categories.slice(0, maxVisibleCategories);
  const hiddenCategoriesCount = categories.length - maxVisibleCategories;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.05, 1.5), ease: "easeOut" }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="h-full"
    >
      <Card className="h-full flex flex-col bg-card border-card-border hover:border-[#404040] transition-colors duration-300 overflow-hidden" data-testid={`card-place-${index}`}>
        <CardContent className="p-5 flex flex-col flex-1 gap-4">
          <div className="flex justify-between items-start gap-4">
            <div>
              <h3 className="text-lg font-semibold leading-tight text-foreground" data-testid={`text-title-${index}`}>
                {title}
              </h3>
              <Badge variant="secondary" className="mt-2 bg-[#2a2a2a] text-white hover:bg-[#333] border-none" data-testid={`badge-category-${index}`}>
                {categoryName}
              </Badge>
            </div>
            
            <div className="flex flex-col items-end text-right shrink-0">
              <div className="flex items-center gap-1" data-testid={`text-rating-${index}`}>
                <span className="font-medium text-foreground">{totalScore !== null ? totalScore.toFixed(1) : "—"}</span>
                <Star className={`w-4 h-4 ${totalScore !== null ? 'fill-primary text-primary' : 'text-muted-foreground'}`} />
              </div>
              <span className="text-xs text-muted-foreground mt-0.5">
                {reviewsCount !== null ? `${reviewsCount} reviews` : "No rating"}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-2 mt-2">
            <div className="flex items-start gap-2 text-sm text-muted-foreground">
              <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
              <span className="leading-snug">{displayAddress}</span>
            </div>
            
            {phone && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="w-4 h-4 shrink-0" />
                <span>{phone}</span>
              </div>
            )}
            
            {website && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground truncate">
                <Globe className="w-4 h-4 shrink-0" />
                <a 
                  href={website} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-primary hover:underline truncate"
                  data-testid={`link-website-${index}`}
                >
                  {new URL(website).hostname.replace('www.', '')}
                </a>
              </div>
            )}
          </div>

          <div className="mt-auto pt-4 flex flex-col gap-4">
            <div className="flex flex-wrap gap-1.5">
              {visibleCategories.map((cat, i) => (
                <span key={i} className="text-xs px-2 py-0.5 rounded-full bg-muted text-muted-foreground border border-card-border">
                  {cat}
                </span>
              ))}
              {hiddenCategoriesCount > 0 && (
                <span className="text-xs px-2 py-0.5 rounded-full bg-muted text-muted-foreground border border-card-border">
                  +{hiddenCategoriesCount} more
                </span>
              )}
            </div>

            <a 
              href={url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-2.5 bg-primary text-primary-foreground text-sm font-medium rounded-md hover:bg-primary/90 transition-colors"
              data-testid={`link-maps-${index}`}
            >
              <span>View on Maps</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
